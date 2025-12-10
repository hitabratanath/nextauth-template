import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { generateTutorial } from '@/lib/gemini';

export async function POST(request: Request) {
  try {
    const session = await auth();
    
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { topic } = await request.json();

    if (!topic || typeof topic !== 'string') {
      return NextResponse.json({ error: 'Topic is required' }, { status: 400 });
    }

    const questions = await generateTutorial(topic);
    return NextResponse.json({ questions });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to generate tutorial';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
