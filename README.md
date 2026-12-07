# Portfolio — Sarthak Namdeo Khawle

Personal portfolio website built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**, featuring an interactive 7-step binary Maths Magic puzzle and a Gemini-powered **Ask Sarthak's AI** assistant.

## Highlights
- **Interactive Maths Magic Puzzle:** 7-step binary mind-reader covering numbers 1–100 (`src/components/MathMagicPuzzle.tsx`).
- **Ask Sarthak's AI:** Chat interface backed by a `/api/chat` proxy calling `gemini-3.5-flash-lite` (`src/components/AskSarthakAI.tsx`, `worker/index.ts`).
- **Projects & Problem Solving:** Featured projects (RL Trading System, Heuristic Graph Resolution, Multi-Agent SLM Bot, Mess Student Meal Tracker) and Codeforces / LeetCode / CSES.fi stats (`src/data/portfolio.ts`).

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.dev.vars` in the project root with your Gemini API key:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```

## Build & Worker Deployment

- Build the frontend:
  ```bash
  npm run build
  ```
- Deploy the `/api/chat` Cloudflare Worker:
  ```bash
  npx wrangler secret put GEMINI_API_KEY
  npx wrangler deploy
  ```
  If hosting the frontend separately (e.g., GitHub Pages or Cloudflare Pages), set `VITE_CHAT_API_URL` to your deployed Worker URL.
