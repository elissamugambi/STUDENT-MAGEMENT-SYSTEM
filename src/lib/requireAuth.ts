import { NextRequest, NextResponse } from 'next/server';
import { normalizeAuthToken, verifyAuthToken } from './auth';
import { db } from './db';

export async function getUserFromRequest(request: NextRequest) {
  const authHeader = request.headers.get('authorization') || '';
  let token = normalizeAuthToken(authHeader);

  if (!token) {
    const authTokenCookie = request.cookies.get('authToken');
    const authCookie = request.cookies.get('auth');
    token = authTokenCookie?.value || authCookie?.value || '';
  }

  if (!token) return null;

  try {
    const decoded = verifyAuthToken(token);
    if (!decoded || !decoded.userId) return null;
    const user = await db.user.findUnique({ where: { id: decoded.userId } });
    return user;
  } catch (err) {
    console.error('getUserFromRequest error:', err);
    return null;
  }
}

export async function requireUser(request: NextRequest) {
  const user = await getUserFromRequest(request);
  if (!user) {
    return NextResponse.json({ ok: false, message: 'Unauthorized' }, { status: 401 });
  }
  return user;
}
