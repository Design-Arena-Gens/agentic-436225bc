export default function DocsPage() {
  return (
    <>
      <h2>Implementation Steps</h2>
      <p>
        This app ships with an exported n8n workflow and free-tool integrations to automate the
        full pipeline from rhyme ideas to YouTube uploads.
      </p>
      <ol>
        <li>
          Import the `n8n/workflow.json` into n8n. Configure credentials for Google Sheets, Hugging
          Face (TTS), Freesound (music), Shotstack (video), and YouTube (OAuth2).
        </li>
        <li>
          Set the webhook/HTTP Request URL in the workflow to this deployment: 
          <code>https://agentic-436225bc.vercel.app/api/idea</code>
        </li>
        <li>
          Run the workflow manually or via cron. Each run generates ideas, stores logs, produces
          an audio track, renders a short video, uploads to YouTube, and appends final status to
          Google Sheets.
        </li>
      </ol>

      <h3>Environment variables</h3>
      <pre>
{`HUGGINGFACE_TOKEN=...          # for TTS models
FREESOUND_API_KEY=...           # for free background music search
SHOTSTACK_API_KEY=...           # for video rendering
YOUTUBE_CLIENT_ID=...           # set in n8n credentials
YOUTUBE_CLIENT_SECRET=...       # set in n8n credentials
GOOGLE_SHEETS via n8n OAuth2    # set in n8n credentials`}
      </pre>

      <h3>Free-tool choices</h3>
      <ul>
        <li>Rhyme ideas: RhymeBrain public API (no key required)</li>
        <li>TTS voiceover: Hugging Face Inference API (free with token)</li>
        <li>Music bed: Freesound API (free key)</li>
        <li>Video rendering: Shotstack API (free developer tier)</li>
        <li>Upload: YouTube via n8n OAuth2 (free)</li>
        <li>Logs: Google Sheets (free)</li>
      </ul>
    </>
  );
}
