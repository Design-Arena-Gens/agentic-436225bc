import { NextRequest, NextResponse } from 'next/server';
import { craftIdeas, fetchRhymes } from '../../../lib/rhymebrain';

export async function POST(req: NextRequest) {
  try {
    const { topic, seedWord } = (await req.json()) as { topic?: string; seedWord?: string };
    if (!topic || !seedWord) {
      return NextResponse.json({ error: 'Missing topic or seedWord' }, { status: 400 });
    }
    const rhymes = await fetchRhymes(seedWord);
    const ideas = craftIdeas(topic, seedWord, rhymes);
    const payload = {
      topic,
      seedWord,
      createdAt: new Date().toISOString(),
      rhymeCandidates: rhymes.slice(0, 15),
      ideas,
    };
    return NextResponse.json(payload, { status: 200 });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message ?? 'Unknown error' }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ ok: true, usage: 'POST { topic, seedWord }' });
}
