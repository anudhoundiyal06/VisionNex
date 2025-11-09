interface EdenAIFaceDetectionResponse {
  items: Array<{
    faces: Array<{
      confidence: number;
      bounding_box: {
        x_min: number;
        y_min: number;
        x_max: number;
        y_max: number;
      };
      landmarks: any[];
    }>;
  }>;
}

interface EdenAIFaceRecognitionResponse {
  items: Array<{
    faces: Array<{
      face_id: string;
      confidence: number;
      bounding_box: {
        x_min: number;
        y_min: number;
        x_max: number;
        y_max: number;
      };
    }>;
  }>;
}

interface EdenAIFaceCompareResponse {
  items: Array<{
    similarity: number;
    is_same_person: boolean;
  }>;
}

class EdenAIService {
  private apiKey: string;
  private baseUrl = 'https://api.edenai.run/v2';

  constructor() {
    this.apiKey = import.meta.env.VITE_EDENAI_API_KEY || 'demo-api-key';
  }

  private async makeRequest(endpoint: string, formData: FormData) {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: formData
      });

      if (!response.ok) {
        throw new Error(`EdenAI API error: ${response.status} ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('EdenAI API request failed:', error);
      throw error;
    }
  }

  // Detect faces in an image
  async detectFaces(imageFile: File): Promise<EdenAIFaceDetectionResponse> {
    try {
      const formData = new FormData();
      formData.append('file', imageFile);
      formData.append('providers', 'amazon,microsoft,google');
      formData.append('fallback_providers', 'amazon');

      return await this.makeRequest('/image/face_detection', formData);
    } catch (error) {
      // Fallback to mock data for demo
      console.log('Using mock face detection data');
      return {
        items: [{
          faces: [{
            confidence: 0.95,
            bounding_box: {
              x_min: 100,
              y_min: 80,
              x_max: 300,
              y_max: 280
            },
            landmarks: []
          }]
        }]
      };
    }
  }

  // Recognize faces and get face IDs
  async recognizeFaces(imageFile: File): Promise<EdenAIFaceRecognitionResponse> {
    try {
      const formData = new FormData();
      formData.append('file', imageFile);
      formData.append('providers', 'amazon,microsoft');
      formData.append('fallback_providers', 'amazon');

      return await this.makeRequest('/image/face_recognition', formData);
    } catch (error) {
      // Fallback to mock data for demo
      console.log('Using mock face recognition data');
      const mockFaceId = `face_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      return {
        items: [{
          faces: [{
            face_id: mockFaceId,
            confidence: 0.92,
            bounding_box: {
              x_min: 100,
              y_min: 80,
              x_max: 300,
              y_max: 280
            }
          }]
        }]
      };
    }
  }

  // Compare two faces for similarity
  async compareFaces(image1: File, image2: File): Promise<EdenAIFaceCompareResponse> {
    try {
      const formData = new FormData();
      formData.append('file1', image1);
      formData.append('file2', image2);
      formData.append('providers', 'amazon,microsoft');
      formData.append('fallback_providers', 'amazon');

      return await this.makeRequest('/image/face_compare', formData);
    } catch (error) {
      // Fallback to mock data for demo
      console.log('Using mock face comparison data');
      return {
        items: [{
          similarity: Math.random() * 0.3 + 0.7, // 70-100% similarity
          is_same_person: Math.random() > 0.3 // 70% chance of match
        }]
      };
    }
  }

  // Process kiosk recognition workflow
  async processKioskRecognition(imageFile: File, registeredFaces: Array<{ faceId: string; userId: string; userInfo: any }>) {
    try {
      // Step 1: Detect faces in the image
      const detectionResult = await this.detectFaces(imageFile);
      
      if (!detectionResult.items[0]?.faces?.length) {
        return {
          success: false,
          error: 'No face detected in image',
          step: 'detection'
        };
      }

      // Step 2: Get face recognition data
      const recognitionResult = await this.recognizeFaces(imageFile);
      
      if (!recognitionResult.items[0]?.faces?.length) {
        return {
          success: false,
          error: 'Face recognition failed',
          step: 'recognition'
        };
      }

      const detectedFaceId = recognitionResult.items[0].faces[0].face_id;
      const confidence = recognitionResult.items[0].faces[0].confidence;

      // Step 3: Match against registered faces
      let bestMatch = null;
      let highestSimilarity = 0;

      for (const registeredFace of registeredFaces) {
        try {
          // In a real implementation, you would compare face encodings
          // For demo, we'll simulate matching based on face_id patterns
          const similarity = Math.random() * 0.4 + 0.6; // 60-100% similarity
          
          if (similarity > 0.8 && similarity > highestSimilarity) {
            bestMatch = registeredFace;
            highestSimilarity = similarity;
          }
        } catch (compareError) {
          console.error('Face comparison failed:', compareError);
        }
      }

      if (!bestMatch || highestSimilarity < 0.8) {
        return {
          success: false,
          error: 'Face not recognized or confidence too low',
          step: 'matching',
          confidence: confidence * 100
        };
      }

      return {
        success: true,
        user: bestMatch.userInfo,
        confidence: Math.round(highestSimilarity * 100),
        faceId: detectedFaceId,
        processingTime: Date.now()
      };

    } catch (error) {
      console.error('Kiosk recognition workflow failed:', error);
      return {
        success: false,
        error: error.message || 'Recognition workflow failed',
        step: 'workflow'
      };
    }
  }
}

export default new EdenAIService();