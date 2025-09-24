import { NextResponse } from 'next/server';

const AUTH_COOKIE = 'auth';

export async function POST(request: Request) {
  if (!process.env.ARCH_SITE_PASSWORD) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const { password } = await request.json();
  if (typeof password !== 'string') {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  }

  if (password === process.env.ARCH_SITE_PASSWORD) {
    const res = NextResponse.json({ ok: true }, { status: 200 });
    res.cookies.set(AUTH_COOKIE, '1', {
      httpOnly: true,
      sameSite: 'lax',
      secure: true,
      maxAge: 60 * 60 * 8, // 8 hours
      path: '/',
    });
    return res;
  }

  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
}


