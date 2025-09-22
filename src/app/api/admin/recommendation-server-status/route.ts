import { NextResponse } from 'next/server';

export async function GET() {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 seconds

  try {
    const response = await fetch(`https://recommend-movie-content-based.onrender.com/health`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (response.ok) {
      const data = await response.json();
      if (data.status === 'online') {
        return NextResponse.json({ status: 'online' });
      }
    }
    
    return NextResponse.json({ status: 'offline' });

  } catch (error) {
    return NextResponse.json({ status: 'offline' });
  }
}