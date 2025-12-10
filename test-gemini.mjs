import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = 'AIzaSyBUvg0dF_sVwl2RMTtnTiOI1iO_9KJyu6A';
const genAI = new GoogleGenerativeAI(apiKey);

async function test() {
  try {
    console.log('Testing Gemini API with gemini-pro...');
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    const prompt = `Generate 5 practice questions for learning: React Hooks

You MUST respond with ONLY valid JSON. No markdown, no code blocks, no explanations.

Format:
{
  "questions": [
    {"id": 1, "question": "...", "solution": "..."},
    {"id": 2, "question": "...", "solution": "..."},
    {"id": 3, "question": "...", "solution": "..."},
    {"id": 4, "question": "...", "solution": "..."},
    {"id": 5, "question": "...", "solution": "..."}
  ]
}`;

    const result = await model.generateContent(prompt);
    let text = result.response.text();
    text = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    console.log('Response:', text.substring(0, 200) + '...');
    const data = JSON.parse(text);
    console.log('Success! Got', data.questions.length, 'questions');
  } catch (error) {
    console.error('Error:', error.message);
  }
}

test();
