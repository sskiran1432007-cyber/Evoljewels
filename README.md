Evolaris — Vite + React + Tailwind scaffold

This workspace contains a scaffolded React app (`src/App.jsx`) based on your provided component code.

Prerequisites
- Node.js (>=16) and npm installed on your machine. The `npm` command is currently not found in your environment. Install Node.js from https://nodejs.org/ and re-run the setup steps below.

Setup
1. Install dependencies:

   npm install

2. Start the dev server:

   npm run dev

Notes
- The Gemini API key should be provided via a Vite environment variable named `VITE_GEMINI_API_KEY`. Create a `.env` file at the project root with:

  VITE_GEMINI_API_KEY=your_api_key_here

- Tailwind CSS is configured. If you change class names, rebuild the dev server.

Next steps
- Run `npm install` after installing Node.js.
- Start the dev server and open the URL printed by Vite (usually http://localhost:5173).
- If you want, I can add TypeScript, ESLint, and a few basic tests next.
