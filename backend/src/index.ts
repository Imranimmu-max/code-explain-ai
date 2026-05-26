import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const app = express();
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

app.post('/api/explain', async (req: Request, res: Response): Promise<void> => {
  try {
    const { code, language } = req.body;
    console.log(`\n--- New Request ---`);
    console.log(`Language: ${language}`);
    console.log(`Code length: ${code?.length || 0} characters`);

    if (!code || !language) {
      console.log('Error: Code and language are required.');
      res.status(400).json({ error: 'Code and language are required.' });
      return;
    }

    if (!process.env.GEMINI_API_KEY) {
      res.status(500).json({ error: 'Gemini API key is not configured on the server.' });
      return;
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `You are an expert programming teacher helping beginner BCA students.

Explain the following code in a simple and beginner-friendly way.
The language is ${language}.

Return the response in JSON format exactly as follows.
Include:
- summary (string)
- lineByLineExplanation (array of strings)
- output (string)
- complexity (string)

Keep explanations short, clear, and easy to understand.

Code:
${code}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // The model might return the JSON wrapped in markdown code blocks, extract it.
    let jsonStr = text.trim();
    if (jsonStr.startsWith('\`\`\`json')) {
      jsonStr = jsonStr.substring(7);
      if (jsonStr.endsWith('\`\`\`')) {
        jsonStr = jsonStr.substring(0, jsonStr.length - 3);
      }
    } else if (jsonStr.startsWith('\`\`\`')) {
      jsonStr = jsonStr.substring(3);
      if (jsonStr.endsWith('\`\`\`')) {
        jsonStr = jsonStr.substring(0, jsonStr.length - 3);
      }
    }

    const parsedData = JSON.parse(jsonStr.trim());
    console.log('AI response successfully parsed and returning to frontend.');
    res.json(parsedData);
  } catch (error) {
    console.error('--- Error occurred ---');
    console.error('Error generating explanation:', error);
    res.status(500).json({
      summary: "Error occurred while analyzing your code. Please check server logs.",
      lineByLineExplanation: [],
      output: "Error",
      complexity: "Unknown"
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
