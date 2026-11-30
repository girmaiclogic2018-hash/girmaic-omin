import express from 'express';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

async function startServer() {
  const app = express();
  app.use(express.json());

  const PORT = Number(process.env.PORT || 3000);

  // Initialize Gemini API client if key is available
  const apiKey = process.env.GEMINI_API_KEY;
  const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', service: 'Girmaic Omnibrain API', timestamp: new Date().toISOString() });
  });

  // AI Assistant Endpoint
  app.post('/api/ai/chat', async (req, res) => {
    try {
      const { prompt, context, systemInstruction } = req.body;
      
      if (!ai) {
        return res.status(500).json({ 
          error: 'Gemini API key is not configured. Please set GEMINI_API_KEY in environment secrets.' 
        });
      }

      if (!prompt) {
        return res.status(400).json({ error: 'Prompt is required.' });
      }

      const defaultSystemInstruction = `You are GIRMAIC OMNIBRAIN™, an elite AI-powered business operations assistant built for SMEs (initially optimized for Ethiopian and international markets). 
      You help business owners, managers, sales, and finance teams with customer inquiries, quotation descriptions, invoice reminder drafts, performance summaries, and administrative recommendations.
      CRITICAL RULES:
      1. Never fabricate financial figures, invoices, or customer data. Use only the provided context data.
      2. Be professional, concise, and structured.
      3. Do not make unauthorized financial or business modifications.
      4. Currency format should respect business context (e.g., ETB Birr, USD, EUR).`;

      const fullSystemInstruction = systemInstruction || defaultSystemInstruction;
      
      const contextString = context ? `\n\nCURRENT BUSINESS CONTEXT DATA:\n${JSON.stringify(context, null, 2)}` : '';
      const fullPrompt = `${prompt}${contextString}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: fullPrompt,
        config: {
          systemInstruction: fullSystemInstruction,
          temperature: 0.3,
        }
      });

      res.json({ 
        success: true, 
        reply: response.text || 'No response generated.' 
      });
    } catch (error: any) {
      console.error('Gemini API Error:', error);
      res.status(500).json({ 
        success: false, 
        error: error.message || 'Internal AI service error.' 
      });
    }
  });

  // Create Vite server in middleware mode
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });

  // Use vite's connect instance as middleware
  app.use(vite.middlewares);

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Girmaic Omnibrain server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});
