import { GoogleGenAI, Type } from '@google/genai';

import {
  AnalysisResult as AnalysisResultType
} from '../types/analysis';


export async function analyzeLogoWithGemini(
  file: File
): Promise<{
  result: AnalysisResultType;
  base64Data: string;
}> {

  // --------------------------------------------------
  // CONVERT IMAGE TO BASE64
  // --------------------------------------------------

  const base64Data = await fileToBase64(file);


  // --------------------------------------------------
  // INITIALIZE GEMINI
  // --------------------------------------------------

  const ai = new GoogleGenAI({
    apiKey: import.meta.env.VITE_GEMINI_API_KEY
  });


  // --------------------------------------------------
  // IMAGE DATA
  // --------------------------------------------------

  const imagePart = {
    inlineData: {
      mimeType: file.type,
      data: base64Data
    }
  };


  // --------------------------------------------------
  // PROMPT
  // --------------------------------------------------

  const prompt = `
Analyze the provided logo image.

Identify the brand and provide the following details:

1. Brand Name
2. Company Info (Brief information about the company)
3. Founding Background (When and how the company was founded)
4. Symbolic Meaning (What the logo symbolizes)
5. Similarity Percentage (AI-estimated similarity percentage to the known original logo, 0-100)
6. Originality Interpretation (Explanation of whether the logo appears original or potentially modified based on the similarity percentage and visual cues.)

If the logo is completely unrecognizable, provide a best guess or state that it is unknown.
`;


  // --------------------------------------------------
  // GEMINI REQUEST
  // --------------------------------------------------

  const response =
    await ai.models.generateContent({

      model: 'gemini-3-flash-preview',

      contents: {
        parts: [
          imagePart,
          {
            text: prompt
          }
        ]
      },

      config: {

        responseMimeType:
          'application/json',

        responseSchema: {

          type: Type.OBJECT,

          properties: {

            brandName: {
              type: Type.STRING
            },

            companyInfo: {
              type: Type.STRING
            },

            foundingBackground: {
              type: Type.STRING
            },

            symbolicMeaning: {
              type: Type.STRING
            },

            similarityPercentage: {
              type: Type.NUMBER
            },

            originalityInterpretation: {
              type: Type.STRING
            }

          },

          required: [
            'brandName',
            'companyInfo',
            'foundingBackground',
            'symbolicMeaning',
            'similarityPercentage',
            'originalityInterpretation'
          ]

        }

      }

    });


  // --------------------------------------------------
  // READ GEMINI RESPONSE
  // --------------------------------------------------

  const resultText = response.text;


  if (!resultText) {

    throw new Error(
      'No response from Gemini API'
    );

  }


  // --------------------------------------------------
  // PARSE RESULT
  // --------------------------------------------------

  const result =
    JSON.parse(resultText) as AnalysisResultType;


  // --------------------------------------------------
  // RETURN RESULT + BASE64
  // --------------------------------------------------

  return {
    result,
    base64Data
  };

}


// --------------------------------------------------
// FILE → BASE64
// --------------------------------------------------

function fileToBase64(
  file: File
): Promise<string> {

  return new Promise(
    (resolve, reject) => {

      const reader =
        new FileReader();


      reader.onload = () => {

        try {

          const result =
            reader.result as string;


          const base64Data =
            result.split(',')[1];


          if (!base64Data) {

            reject(
              new Error(
                'Failed to convert image to Base64'
              )
            );

            return;

          }


          resolve(base64Data);

        } catch (error) {

          reject(error);

        }

      };


      reader.onerror = () => {

        reject(
          new Error(
            'Failed to read image file'
          )
        );

      };


      reader.readAsDataURL(file);

    }
  );

}