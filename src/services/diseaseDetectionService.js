import openai from './openaiClient';

/**
 * Analyzes plant images for disease detection using OpenAI's vision capabilities.
 * @param {File|string} image - Image file or URL to analyze
 * @param {string} cropType - Type of crop (wheat, rice, maize, etc.)
 * @returns {Promise<Object>} Disease analysis results
 */
export async function analyzeImageForDisease(image, cropType) {
  try {
    // Convert image to URL if it's a File object
    let imageUrl;
    
    if (typeof image === 'string') {
      imageUrl = image;
    } else if (image?.url) {
      imageUrl = image?.url;
    } else if (image instanceof File) {
      imageUrl = URL.createObjectURL(image);
    } else {
      throw new Error('Invalid image format. Please provide a File object or image URL.');
    }

    // Create a comprehensive disease detection prompt
    const systemPrompt = `You are an expert agricultural pathologist specializing in plant disease identification. 
    Analyze the provided crop image and provide detailed information about any diseases detected.
    
    Your response must be in JSON format with the following structure:
    {
      "disease": "Name of the disease (or 'Healthy' if no disease detected)",
      "confidence": "Confidence level as a number between 0-100",
      "symptoms": "Detailed description of visible symptoms",
      "severity": "Disease severity: 'Low', 'Medium', 'High', or 'Critical'",
      "naturalTreatments": [
        {
          "name": "Treatment name",
          "description": "How it works",
          "application": "How to apply"
        }
      ],
      "chemicalTreatments": [
        {
          "name": "Chemical name and concentration",
          "description": "How it works",
          "dosage": "Recommended dosage",
          "application": "Application instructions"
        }
      ],
      "preventionTips": [
        "Prevention tip 1",
        "Prevention tip 2"
      ],
      "relatedArticles": [
        {
          "title": "Article title",
          "summary": "Article summary"
        }
      ]
    }`;

    const userPrompt = `Analyze this ${cropType} plant image for diseases. Look for:
    - Leaf spots, lesions, or discoloration
    - Fungal growths or spores
    - Wilting or necrosis
    - Unusual growth patterns
    - Pest damage signs
    
    Provide specific identification and treatment recommendations for ${cropType} cultivation.`;

    const response = await openai?.chat?.completions?.create({
      model: 'gpt-4o', // Using GPT-4 with vision capabilities
      messages: [
        { 
          role: 'system', 
          content: systemPrompt
        },
        {
          role: 'user',
          content: [
            { type: 'text', text: userPrompt },
            { 
              type: 'image_url', 
              image_url: { 
                url: imageUrl,
                detail: 'high' // Request high-detail analysis
              }
            },
          ],
        },
      ],
      response_format: {
        type: 'json_schema',
        json_schema: {
          name: 'disease_analysis',
          schema: {
            type: 'object',
            properties: {
              disease: { type: 'string' },
              confidence: { type: 'number' },
              symptoms: { type: 'string' },
              severity: { type: 'string', enum: ['Low', 'Medium', 'High', 'Critical'] },
              naturalTreatments: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    name: { type: 'string' },
                    description: { type: 'string' },
                    application: { type: 'string' }
                  },
                  required: ['name', 'description', 'application']
                }
              },
              chemicalTreatments: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    name: { type: 'string' },
                    description: { type: 'string' },
                    dosage: { type: 'string' },
                    application: { type: 'string' }
                  },
                  required: ['name', 'description', 'dosage', 'application']
                }
              },
              preventionTips: {
                type: 'array',
                items: { type: 'string' }
              },
              relatedArticles: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    title: { type: 'string' },
                    summary: { type: 'string' }
                  },
                  required: ['title', 'summary']
                }
              }
            },
            required: ['disease', 'confidence', 'symptoms', 'severity', 'naturalTreatments', 'chemicalTreatments', 'preventionTips', 'relatedArticles'],
            additionalProperties: false,
          },
        },
      },
      max_tokens: 2000,
    });

    const analysisResult = JSON.parse(response?.choices?.[0]?.message?.content);
    
    // Clean up the temporary URL if we created one
    if (image instanceof File) {
      URL.revokeObjectURL(imageUrl);
    }

    return {
      ...analysisResult,
      cropType,
      timestamp: new Date()?.toISOString(),
      analysisSource: 'OpenAI GPT-4 Vision'
    };

  } catch (error) {
    console.error('Error analyzing image for disease:', error);
    
    // Provide fallback analysis if OpenAI fails
    if (error?.message?.includes('API key') || error?.message?.includes('authentication')) {
      throw new Error('OpenAI API key is not configured. Please add your VITE_OPENAI_API_KEY to the .env file.');
    }
    
    if (error?.message?.includes('quota') || error?.message?.includes('rate limit')) {
      throw new Error('OpenAI API quota exceeded. Please check your OpenAI account usage.');
    }
    
    // Return a structured error response
    return {
      disease: 'Analysis Failed',
      confidence: 0,
      symptoms: 'Unable to analyze image due to technical error.',
      severity: 'Unknown',
      naturalTreatments: [],
      chemicalTreatments: [],
      preventionTips: ['Please try uploading a clearer image', 'Ensure good lighting when capturing plant images'],
      relatedArticles: [],
      cropType,
      timestamp: new Date()?.toISOString(),
      analysisSource: 'Error Fallback',
      error: error?.message
    };
  }
}

/**
 * Validates if the image is suitable for disease analysis
 * @param {File} imageFile - Image file to validate
 * @returns {Object} Validation result
 */
export function validateImageForAnalysis(imageFile) {
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  const maxSize = 10 * 1024 * 1024; // 10MB limit
  
  if (!imageFile) {
    return { isValid: false, error: 'No image file provided' };
  }
  
  if (!validTypes?.includes(imageFile?.type)) {
    return { 
      isValid: false, 
      error: 'Invalid file type. Please use JPEG, PNG, or WebP format.' 
    };
  }
  
  if (imageFile?.size > maxSize) {
    return { 
      isValid: false, 
      error: 'File size too large. Please use images smaller than 10MB.' 
    };
  }
  
  return { isValid: true };
}

/**
 * Enhances user prompts for better image analysis
 * @param {string} cropType - Type of crop
 * @param {string} userNote - Optional user notes about the plant condition
 * @returns {Promise<string>} Enhanced prompt for better analysis
 */
export async function enhanceAnalysisPrompt(cropType, userNote = '') {
  if (!userNote) return `Analyze this ${cropType} plant for diseases and provide recommendations.`;
  
  try {
    const response = await openai?.chat?.completions?.create({
      model: 'gpt-4o',
      messages: [
        { 
          role: 'system', 
          content: 'You enhance user descriptions for plant disease analysis. Make them more specific and technical while keeping the original intent.' 
        },
        { 
          role: 'user', 
          content: `Enhance this plant analysis request for ${cropType}: "${userNote}"` 
        },
      ],
      max_tokens: 150,
    });

    return response?.choices?.[0]?.message?.content;
  } catch (error) {
    console.error('Error enhancing prompt:', error);
    return `Analyze this ${cropType} plant for diseases. User notes: ${userNote}`;
  }
}
