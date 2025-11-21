"use client";
import { useState } from 'react';

export default function HomePage() {
  const [topic, setTopic] = useState("love and rain");
  const [seedWord, setSeedWord] = useState("pain");
  const [ideas, setIdeas] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function generate() {
    setLoading(true);
    setError(null);
    setIdeas(null);
    try {
      const res = await fetch("/api/idea", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, seedWord }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setIdeas(data);
    } catch (e: any) {
      setError(e.message ?? "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <section>
        <h2>Rhyme Idea Generator</h2>
        <p className="badge">Local preview of the n8n webhook result</p>
        <div className="grid">
          <div>
            <label>Topic or theme</label>
            <input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="e.g. perseverance" />
          </div>
          <div>
            <label>Seed word to rhyme</label>
            <input value={seedWord} onChange={(e) => setSeedWord(e.target.value)} placeholder="e.g. brave" />
          </div>
        </div>
        <button onClick={generate} disabled={loading}>{loading ? "Generating..." : "Generate ideas"}</button>
      </section>

      {error && (
        <section>
          <strong style={{ color: "#fecaca" }}>Error: {error}</strong>
        </section>
      )}

      {ideas && (
        <section>
          <h3>Ideas</h3>
          <pre>{JSON.stringify(ideas, null, 2)}</pre>
        </section>
      )}

      <section>
        <h2>Automation overview</h2>
        <ol>
          <li>Generate rhyme ideas via free RhymeBrain API</li>
          <li>Append result to Google Sheets</li>
          <li>Generate TTS voiceover (Hugging Face TTS, free token)</li>
          <li>Select free background music (Freesound API)</li>
          <li>Render video via Shotstack (free developer tier)</li>
          <li>Upload to YouTube and log results</li>
        </ol>
      </section>
    </>
  );
}
