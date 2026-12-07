import { SARTHAK_SYSTEM_PROMPT } from '../shared/sarthakKnowledge';

interface Env {
  GEMINI_API_KEY: string;
  GEMINI_MODEL?: string;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    const url = new URL(request.url);
    if (url.pathname !== '/api/chat' || request.method !== 'POST') {
      return Response.json(
        { error: 'Not found' },
        { status: 404, headers: CORS_HEADERS }
      );
    }

    if (!env.GEMINI_API_KEY) {
      return Response.json(
        { error: 'GEMINI_API_KEY is not configured' },
        { status: 500, headers: CORS_HEADERS }
      );
    }

    try {
      const body = (await request.json()) as { messages?: ChatMessage[] };
      const messages = Array.isArray(body.messages) ? body.messages.slice(-12) : [];

      if (messages.length === 0) {
        return Response.json(
          { error: 'Messages array is required' },
          { status: 400, headers: CORS_HEADERS }
        );
      }

      const model = env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`;

      const contents = messages.map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: String(m.content || '').slice(0, 2000) }],
      }));

      const geminiRes = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: SARTHAK_SYSTEM_PROMPT }],
          },
          contents,
          generationConfig: {
            temperature: 0.6,
            maxOutputTokens: 450,
          },
        }),
      });

      if (!geminiRes.ok) {
        const errText = await geminiRes.text();
        return Response.json(
          { error: 'Upstream AI request failed', detail: errText.slice(0, 200) },
          { status: 502, headers: CORS_HEADERS }
        );
      }

      const data = (await geminiRes.json()) as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string }> };
        }>;
      };

      const reply =
        data.candidates?.[0]?.content?.parts
          ?.map((p) => p.text || '')
          .join('')
          .trim() || "Sorry, I couldn't generate a response right now.";

      return Response.json({ reply }, { headers: CORS_HEADERS });
    } catch {
      return Response.json(
        { error: 'Invalid request body' },
        { status: 400, headers: CORS_HEADERS }
      );
    }
  },
};
