# Agentic Rhymes Automation (n8n + Next.js)

Automated, free-tool–friendly pipeline: rhyme ideas → Google Sheets → TTS → video → YouTube, with a small Next.js service for idea generation and documentation.

- Live endpoint used by n8n: `https://agentic-436225bc.vercel.app/api/idea`
- Docs page: `/docs`
- Health check: `/api-health`

## Features
- Rhyme ideas via RhymeBrain public API (no key needed)
- Google Sheets logging (pre/post)
- TTS via Hugging Face Inference API (free token)
- Background music via Freesound API (free key)
- Video render via Shotstack API (free developer tier)
- Upload to YouTube via n8n OAuth2

## Quick start (local)

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Environment variables

Copy `.env.example` to `.env.local` (used if you extend API endpoints) and set these in n8n credentials:

```
HUGGINGFACE_TOKEN=...
FREESOUND_API_KEY=...
SHOTSTACK_API_KEY=...
```

## n8n workflow

Import `n8n/workflow.json` into n8n and set credentials:

- Google Sheets OAuth2: append rows to `Ideas` and `Logs` sheets
- HuggingFace API: text-to-speech (model `facebook/mms-tts-eng`)
- Freesound API Key: search short tracks matching topic
- Shotstack API Key: compose title + TTS + music, render MP4
- YouTube OAuth2: upload as `unlisted`

Update the HTTP Request node URL to your deployment if different from the provided Vercel URL.

## Implementation steps

1. Generate ideas
   - HTTP POST to `/api/idea` with `{ topic, seedWord }` uses RhymeBrain to fetch rhymes and crafts structured hooks, title, and a TTS prompt.
2. Log to Sheets (pre)
   - Append timestamp, topic, seed, hooks, and prompt to `Ideas!A:F`.
3. Create audio (TTS)
   - POST to Hugging Face Inference API `facebook/mms-tts-eng` with the prompt; capture returned audio (binary/wav) for the voiceover.
4. Pick music
   - GET Freesound search for short tracks (5–30s), pick top preview mp3 URL.
5. Make video
   - POST Shotstack `render` with a minimal timeline: opening title card, background music, and the TTS voiceover layered together; export MP4.
6. Upload to YouTube
   - Use n8n YouTube node to upload the video as `unlisted`. Title is from the idea pack.
7. Log to Sheets (post)
   - Append final video URL and YouTube ID to `Logs` sheet.

## API

- `POST /api/idea`
  - body: `{ "topic": string, "seedWord": string }`
  - response: `{ topic, seedWord, createdAt, rhymeCandidates, ideas: { title, hooks[], lines[], prompt } }`

- `GET /api-health` → `{ ok: true, ts }`

## Deployment (Vercel)

```bash
npm run build
# then deploy
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-436225bc
```

After deployment, verify:

```bash
curl https://agentic-436225bc.vercel.app
```

If verification fails, retry up to 3 times with small delays.

## Notes
- The workflow uses only free or free-tier tools.
- You can swap TTS or video providers by replacing the HTTP Request nodes.
