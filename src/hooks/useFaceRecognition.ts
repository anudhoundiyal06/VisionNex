import { useState, useCallback } from 'react';
import { detectFace, recognizeFace, FaceDetectionResult, RecognitionResult } from '../utils/faceRecognition';

export const useFaceRecognition = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [detectionResult, setDetectionResult] = useState<FaceDetectionResult | null>(null);
  const [recognitionResult, setRecognitionResult] = useState<RecognitionResult | null>(null);

  const processImage = useCallback(async (imageData: string) => {
    setIsProcessing(true);
    setDetectionResult(null);
    setRecognitionResult(null);

    try {
      // First detect face
      const detection = await detectFace(imageData);
      setDetectionResult(detection);

      if (detection.detected) {
        // Then recognize face
        const recognition = await recognizeFace(imageData);
        setRecognitionResult(recognition);
      }
    } catch (error) {
      console.error('Face processing failed:', error);
    } finally {
      setIsProcessing(false);
    }
  }, []);

  const reset = useCallback(() => {
    setDetectionResult(null);
    setRecognitionResult(null);
    setIsProcessing(false);
  }, []);

  return {
    isProcessing,
    detectionResult,
    recognitionResult,
    processImage,
    reset
  };
};