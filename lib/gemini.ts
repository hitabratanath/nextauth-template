import { GoogleGenerativeAI } from '@google/generative-ai';
import { env } from './env';

const genAI = new GoogleGenerativeAI(env.GEMINI_API_KEY);

export interface Question {
  id: number;
  question: string;
  solution: string;
}

export interface TutorialResponse {
  questions: Question[];
}

export async function generateTutorial(topic: string): Promise<Question[]> {
  if (!env.GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY is not configured');
  }

  const model = genAI.getGenerativeModel({ 
    model: 'gemini-2.5-flash',
  });

  const prompt = `Generate 5 practice questions for learning: ${topic}

You MUST respond with ONLY valid JSON. No markdown, no code blocks, no explanations.

IMPORTANT: Avoid special characters that need escaping. Use simple text.

Example for "JavaScript Arrays":
{
  "questions": [
    {"id": 1, "question": "Create an array with 5 numbers", "solution": "const arr = [1, 2, 3, 4, 5];"},
    {"id": 2, "question": "Add element to end of array", "solution": "Use push method: arr.push(6);"}
  ]
}

Example for "Python Lists":
{
  "questions": [
    {"id": 1, "question": "Create a list with 3 strings", "solution": "my_list = ['apple', 'banana', 'cherry']"},
    {"id": 2, "question": "Get the second element", "solution": "my_list[1] returns banana"}
  ]
}

Now generate 5 questions for: ${topic}

Return ONLY the JSON:`;

  try {
    const result = await model.generateContent(prompt);
    let text = result.response.text();
    
    // Clean markdown code blocks if present
    text = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    
    // Fix common JSON escape issues
    text = text.replace(/\\'/g, "'");
    text = text.replace(/([^\\])\\([^"\\\/'bfnrtu])/g, '$1$2');
    
    const data: TutorialResponse = JSON.parse(text);
    return data.questions;
  } catch (error) {
    throw new Error(`Failed to generate tutorial: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}
