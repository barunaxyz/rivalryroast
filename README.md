# Rivalry Roast 🔥 — AI-Powered World Cup Banter Generator

[Live Demo](https://rivalryroast.vercel.app/)

## What is it?
**Rivalry Roast** is a fun web app that generates hilarious, AI-powered roasts about rivalries between World Cup 2026 teams. Pick any two national teams, hit "Roast Them!", and get a witty commentary packed with football banter, historical references, and cheeky one-liners — all delivered in the style of a charismatic football commentator.

## Features
- 🏳️ Select from all 48 World Cup 2026 qualified nations (with real flag images)
- 🔥 AI generates unique, funny roasts for every team combination
- 🔊 Text-to-speech reads the roast aloud automatically
- 📋 Copy & Share buttons for social media
- 🎨 Premium dark UI with glassmorphism, fire-themed gradients, and smooth animations

## Tech Stack
- **Frontend**: React (via Vite)
- **Styling**: Tailwind CSS v4
- **AI**: Google Gemini API (`gemini-2.5-flash`)
- **Speech**: Web Speech API (browser built-in)
- **Flags**: flagcdn.com (free CDN)

## Architecture

The app is intentionally simple — a single-page frontend with no backend or database. All "rivalry knowledge" comes directly from Google Gemini's general knowledge.

```
User picks Team A & Team B
        ↓
Prompt sent to Gemini API
        ↓
AI response displayed as a styled "roast card"
+ auto-read aloud via Text-to-Speech
```

## Running Locally

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env.local` file in the root directory and add your Gemini API key:
   ```env
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
