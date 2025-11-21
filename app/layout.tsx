import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Agentic Rhymes Automation (n8n + Next.js)',
  description: 'Automated pipeline: rhyme ideas ? Sheets ? audio ? video ? YouTube',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <header>
            <h1>Agentic Rhymes Automation</h1>
            <nav>
              <a href="/">Home</a>
              <a href="/docs">Docs</a>
              <a href="/api-health" target="_blank" rel="noreferrer">API Health</a>
            </nav>
          </header>
          <main>{children}</main>
          <footer>
            <small>Built for n8n orchestration ? Free-tool friendly</small>
          </footer>
        </div>
      </body>
    </html>
  );
}
