import { NextResponse } from 'next/server';
import cookie from 'cookie';

export async function POST() {
  const serializedCookie = cookie.serialize('auth_token', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: -1, // Expire instantly
    path: '/',
  });

  const response = NextResponse.json({ message: 'Logged out successfully' }, { status: 200 });
  response.headers.set('Set-Cookie', serializedCookie);

  return response;
}
