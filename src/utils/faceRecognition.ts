// Mock face recognition utilities
export interface FaceDetectionResult {
  detected: boolean;
  confidence: number;
  boundingBox?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

export interface RecognitionResult {
  isMatch: boolean;
  confidence: number;
  personId?: string;
  message: string;
}

// Simulate face detection in an image
export const detectFace = async (imageData: string): Promise<FaceDetectionResult> => {
  // Simulate processing delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Mock detection result (90% chance of detecting a face)
  const detected = Math.random() > 0.1;
  
  return {
    detected,
    confidence: detected ? Math.floor(Math.random() * 20) + 80 : 0,
    boundingBox: detected ? {
      x: Math.floor(Math.random() * 100) + 50,
      y: Math.floor(Math.random() * 100) + 50,
      width: Math.floor(Math.random() * 200) + 150,
      height: Math.floor(Math.random() * 200) + 150
    } : undefined
  };
};

// Simulate face recognition against database
export const recognizeFace = async (imageData: string): Promise<RecognitionResult> => {
  // Simulate processing delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Mock recognition result (60% chance of match for demo purposes)
  const isMatch = Math.random() > 0.4;
  const confidence = Math.floor(Math.random() * 20) + 80;
  
  return {
    isMatch,
    confidence,
    personId: isMatch ? `person_${Math.floor(Math.random() * 1000)}` : undefined,
    message: isMatch ? 'Hello!' : 'Who are you!!'
  };
};

// Simulate liveness detection
export const detectLiveness = async (videoStream: MediaStream): Promise<boolean> => {
  // Simulate processing delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // Mock liveness result (95% chance of being live)
  return Math.random() > 0.05;
};

// Get camera stream with error handling
export const getCameraStream = async (): Promise<MediaStream | null> => {
  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error('Camera API not supported in this browser');
    }
    
    const stream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: 'user',
        width: { ideal: 640 },
        height: { ideal: 480 }
      },
      audio: false
    });
    return stream;
  } catch (error) {
    console.error('Camera access failed:', error.message || error);
    return null;
  }
};

// Stop camera stream
export const stopCameraStream = (stream: MediaStream) => {
  stream.getTracks().forEach(track => track.stop());
};