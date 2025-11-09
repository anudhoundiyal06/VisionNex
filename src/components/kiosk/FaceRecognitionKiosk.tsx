import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, CheckCircle, AlertCircle, User, RotateCcw, Scan, UserCheck } from 'lucide-react';
import { getCameraStream, stopCameraStream } from '../../utils/faceRecognition';
import ApiService from '../../services/api';

type KioskState = 'idle' | 'activating' | 'detecting' | 'recognizing' | 'success' | 'error';

interface RecognizedUser {
  id: string;
  name: string;
  role: string;
  course?: string;
  batch?: string;
  division?: string;
  avatar: string;
}

const FaceRecognitionKiosk: React.FC = () => {
  const [state, setState] = useState<KioskState>('idle');
  const [recognizedUser, setRecognizedUser] = useState<RecognizedUser | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [countdown, setCountdown] = useState(10);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Auto-reset countdown
  useEffect(() => {
    if (state === 'success' && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (state === 'success' && countdown === 0) {
      resetKiosk();
    }
  }, [state, countdown]);

  const resetKiosk = () => {
    setState('idle');
    setRecognizedUser(null);
    setCountdown(10);
    
    // Properly clean up camera resources
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setIsStreaming(false);
  };

  const activateCamera = async () => {
    setState('activating');
    
    try {
      // Use direct navigator.mediaDevices API for more reliable camera access
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { 
          facingMode: 'user',
          width: { ideal: 640 },
          height: { ideal: 480 }
        },
        audio: false
      });
      
      if (stream && videoRef.current) {
        videoRef.current.srcObject = stream;
        
        // Wait for video to be ready
        await new Promise((resolve) => {
          if (videoRef.current) {
            videoRef.current.onloadedmetadata = () => resolve(void 0);
          }
        });
        
        setIsStreaming(true);
        setState('detecting');
        
        // Start face detection after camera is ready
        setTimeout(() => {
          setState('recognizing');
          performRecognition();
        }, 2000);
      } else {
        console.error('Failed to get camera stream or video element not available');
        setState('error');
        setTimeout(resetKiosk, 3000);
      }
    } catch (error) {
      console.error('Camera activation failed:', error);
      setState('error');
      setTimeout(resetKiosk, 3000);
    }
  };

  const performRecognition = async () => {
    try {
      if (!videoRef.current || !isStreaming) return;

      // Capture frame from video
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      
      if (!context) return;
      
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      
      if (canvas.width === 0 || canvas.height === 0) {
        console.error('Video dimensions not available');
        setState('error');
        setTimeout(resetKiosk, 3000);
        return;
      }
      
      context.drawImage(videoRef.current, 0, 0);
      
      // Convert to blob and create file
      canvas.toBlob(async (blob) => {
        if (!blob) return;
        
        const file = new File([blob], 'kiosk-capture.jpg', { type: 'image/jpeg' });
        
        try {
          const classDetails = {
            subject: 'Kiosk Attendance',
            course: 'BCA',
            batch: '26',
            division: 'A',
            timeSlot: JSON.stringify({
              startTime: new Date().toTimeString().slice(0, 5),
              endTime: new Date(Date.now() + 90 * 60000).toTimeString().slice(0, 5)
            })
          };
          
          const result = await ApiService.recognizeFace(file, classDetails);
          
          // Set recognized user data for the confirmation card
          if (result && result.user) {
            setRecognizedUser({
              id: result.user.id,
              name: result.user.name,
              role: result.user.role || 'student',
              course: result.user.course,
              batch: result.user.batch,
              division: result.user.division,
              avatar: result.user.avatar
            });
            
            // Change state to success to display the confirmation card
            setState('success');
          } else {
            // Handle case where no user is recognized
            console.error('No user data returned from recognition');
            setState('error');
          }
          
        } catch (error) {
          console.error('Face recognition failed:', error);
          setState('error');
          setTimeout(resetKiosk, 3000);
        }
        
        // Stop camera
        if (videoRef.current && videoRef.current.srcObject) {
          const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
          tracks.forEach(track => track.stop());
          videoRef.current.srcObject = null;
        }
        setIsStreaming(false);
      }, 'image/jpeg', 0.8);
      
    } catch (error) {
      console.error('Recognition error:', error);
      setState('error');
      setTimeout(resetKiosk, 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex flex-col">
      {/* Header */}
      <div className="p-8 text-center">
        <div className="flex items-center justify-center space-x-3 mb-4">
          <div className="p-3 bg-white/20 rounded-full">
            <Camera className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white">VisionNex Kiosk</h1>
        </div>
        <div className="text-white/80 space-y-1">
          <div className="text-2xl font-mono">
            {new Date().toLocaleTimeString('en-US', { hour12: true })}
          </div>
          <div className="text-lg">
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center p-8">
        <AnimatePresence mode="wait">
          {state === 'idle' && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center space-y-8"
            >
              <div className="bg-gradient-to-br from-blue-900/80 via-purple-800/80 to-indigo-900/80 backdrop-blur-md rounded-3xl p-12 max-w-md shadow-xl border border-white/10">
                <div className="mb-8">
                  <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <User className="h-12 w-12 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-4">
                    Ready to Mark Attendance
                  </h2>
                  <p className="text-white/80 text-lg">
                    Stand in front of the camera to get started
                  </p>
                </div>
                
                <button
                  onClick={activateCamera}
                  className="w-full bg-gradient-to-r from-blue-900 to-indigo-900 hover:from-blue-800 hover:to-indigo-800 text-white py-4 px-8 rounded-full text-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
                >
                  Start Recognition
                </button>
              </div>
            </motion.div>
          )}

          {/* Activating State */}
          {state === 'activating' && (
            <motion.div
              key="activating"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center space-y-6"
            >
              <div className="bg-gradient-to-br from-blue-900/80 via-purple-800/80 to-indigo-900/80 backdrop-blur-md rounded-3xl p-12 max-w-md shadow-xl border border-white/10">
                <div className="mb-8">
                  <motion.div 
                    className="w-24 h-24 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    <Camera className="h-12 w-12 text-white" />
                  </motion.div>
                  <h2 className="text-2xl font-bold text-white mb-4">
                    Activating Camera...
                  </h2>
                  <p className="text-white/80 text-lg">
                    Please wait a moment
                  </p>
                </div>
                
                <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-blue-500"
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 2 }}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* Detecting and Recognizing States */}
          {(state === 'detecting' || state === 'recognizing') && (
            <motion.div
              key="camera"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center space-y-6"
            >
              <div className="bg-gradient-to-br from-blue-900/80 via-purple-800/80 to-indigo-900/80 backdrop-blur-md rounded-3xl p-8 max-w-2xl shadow-xl border border-white/10">
                {/* Camera Feed */}
                <div className="relative mb-6">
                  <div className="w-80 h-60 bg-black rounded-2xl mx-auto overflow-hidden">
                    {isStreaming ? (
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        muted
                        className="w-full h-full object-cover"
                        style={{ display: 'block' }} /* Ensure video is visible */
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Camera className="h-16 w-16 text-gray-400" />
                      </div>
                    )}
                  </div>
                  
                  {/* Recognition Overlay */}
                  {state === 'detecting' && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-64 h-48 border-2 border-blue-400 rounded-lg animate-pulse"></div>
                    </div>
                  )}
                  
                  {state === 'recognizing' && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-64 h-48 border-2 border-purple-400 rounded-lg">
                        <div className="absolute inset-0 bg-purple-400/20 rounded-lg"></div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Status Messages */}
                <div className="text-white">                  
                  {state === 'detecting' && (
                    <div className="space-y-2">
                      <div className="text-lg font-semibold">Looking for face...</div>
                      <div className="text-white/80">Please position yourself in the frame</div>
                    </div>
                  )}
                  
                  {state === 'recognizing' && (
                    <div className="space-y-2">
                      <div className="text-lg font-semibold">Recognizing...</div>
                      <div className="text-white/80">Processing your identity</div>
                    </div>
                  )}
                </div>
                
                {/* Progress Bar */}
                <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden mt-4">
                  <motion.div 
                    className={`h-full ${state === 'detecting' ? 'bg-blue-500' : 'bg-purple-500'}`}
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {state === 'success' && recognizedUser && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center space-y-6"
            >
              <div className="bg-gradient-to-br from-blue-900/80 via-purple-800/80 to-indigo-900/80 backdrop-blur-md rounded-3xl p-12 max-w-md shadow-xl border border-white/10">
                <div className="mb-8">
                  <motion.div 
                    className="w-24 h-24 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    <CheckCircle className="h-12 w-12 text-white" />
                  </motion.div>
                  <h2 className="text-2xl font-bold text-white mb-4">
                    Attendance Marked Successfully!
                  </h2>
                </div>

                <div className="space-y-4">
                  <motion.img
                    src={recognizedUser.avatar}
                    alt={recognizedUser.name}
                    className="w-20 h-20 rounded-full mx-auto object-cover border-4 border-white/30 shadow-lg"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2 }}
                  />
                  <div className="text-white">
                    <div className="text-xl font-bold">{recognizedUser.name}</div>
                    <div className="text-white/80 capitalize">
                      {recognizedUser.role}
                      {recognizedUser.course && recognizedUser.batch && recognizedUser.division && 
                        ` • ${recognizedUser.course} ${recognizedUser.batch}-${recognizedUser.division}`}
                    </div>
                  </div>
                  
                  {/* Recognition Details */}
                  <div className="bg-white/10 rounded-lg p-4 space-y-2 border border-white/5">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/60">Date:</span>
                      <span className="text-white font-medium">
                        {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-white/60">Time:</span>
                      <span className="text-white font-medium">
                        {new Date().toLocaleTimeString('en-US', { hour12: true })}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 text-white/60">
                  <div className="text-lg font-semibold text-green-300 mb-2">
                    ✓ Attendance Marked Successfully
                  </div>
                  <div>Auto-reset in {countdown} seconds</div>
                </div>
              </div>
            </motion.div>
          )}

          {state === 'error' && (
            <motion.div
              key="error"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center space-y-6"
            >
              <div className="bg-gradient-to-br from-blue-900/80 via-purple-800/80 to-indigo-900/80 backdrop-blur-md rounded-3xl p-12 max-w-md shadow-xl border border-white/10">
                <div className="mb-8">
                  <motion.div 
                    className="w-24 h-24 bg-gradient-to-r from-red-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    <AlertCircle className="h-12 w-12 text-white" />
                  </motion.div>
                  <h2 className="text-2xl font-bold text-white mb-4">
                    Recognition Failed
                  </h2>
                  <p className="text-white/80 text-lg mb-6">
                    Card Not Found. Please try again or contact support.
                  </p>
                </div>
                <button
                  onClick={resetKiosk}
                  className="w-full bg-gradient-to-r from-blue-900 to-indigo-900 hover:from-blue-800 hover:to-indigo-800 text-white py-4 px-8 rounded-full text-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
                >
                  <div className="flex items-center justify-center space-x-2">
                    <RotateCcw className="h-5 w-5" />
                    <span>Try Again</span>
                  </div>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer Instructions */}
      <div className="p-8 text-center bg-gradient-to-r from-blue-900/30 to-indigo-900/30 backdrop-blur-sm mt-auto">
        <div className="text-white/60 text-sm">
          {state === 'idle' && 'Tap the screen or stand in front of the camera to begin'}
          {state === 'activating' && 'Initializing camera system...'}
          {state === 'detecting' && 'Position your face in the camera frame'}
          {state === 'recognizing' && 'Hold still while we identify you'}
          {state === 'success' && 'Attendance recorded successfully'}
          {state === 'error' && 'Please try again or contact administrator'}
        </div>
        <p className="mt-2 text-xs text-white/40">© 2023 Attendance System • Powered by AI</p>
      </div>

      {/* Tap to activate overlay */}
      {state === 'idle' && (
        <motion.div 
          className="absolute inset-0 bg-gradient-to-br from-blue-900/80 to-indigo-900/80 backdrop-blur-sm flex items-center justify-center cursor-pointer"
          onClick={activateCamera}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center space-y-4">
            <motion.div 
              className="w-20 h-20 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto shadow-lg"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <Camera className="h-10 w-10 text-white" />
            </motion.div>
            <p className="text-white text-2xl font-bold">Tap to Start</p>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default FaceRecognitionKiosk;