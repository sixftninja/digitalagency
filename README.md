# MDA — Marketing Decision Agent

## Quick Start
```bash
# 1. Add your Anthropic API key
echo "ANTHROPIC_API_KEY=your_key_here" >> .env.local

# 2. Install dependencies
npm install

# 3. Run locally
npm run dev
# App: http://localhost:3000

# 4. Run with Docker (includes Langfuse)
docker compose up
# App: http://localhost:3000
# Langfuse: http://localhost:3001
```

## Project Structure
- /lib/claude.ts — Claude API wrapper with Langfuse logging
- /lib/prompts/ — All agent prompts (one file per step)
- /lib/context.ts — ProjectContext and contextSlice()
- /lib/db.ts — SQLite database
- /lib/mock-data.ts — Demo monitoring data
- /app/api/ — All API routes
- /components/ — Shared UI components

## Adding Your API Key
Edit .env.local and replace REPLACE_WITH_YOUR_KEY with your Anthropic API key.

## Ahrefs Integration
Currently stubbed. To enable: add AHREFS_API_KEY to .env.local and implement /lib/ahrefs.ts using Bearer token auth against https://api.ahrefs.com/v3/

## Google Search Console & Analytics
Currently using mock data. Integration ready to wire up via OAuth when needed.
