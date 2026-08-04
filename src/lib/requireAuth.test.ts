import { describe, expect, it, vi, beforeEach } from 'vitest';
import { createAuthToken } from '@/lib/auth';
import { getUserFromRequest, requireUser } from './requireAuth';
import { db } from './db';

vi.mock('./db', () => ({
  db: {
    user: {
      findUnique: vi.fn(),
    },
  },
}));

describe('requireAuth helpers', () => {
  const user = {
    id: 'user-1',
    email: 'admin@example.com',
    name: 'Admin User',
    role: 'SCHOOL_ADMIN',
    isActive: true,
  };

  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('returns null when no auth token exists', async () => {
    const request = {
      headers: { get: vi.fn().mockReturnValue(null) },
      cookies: { get: vi.fn().mockReturnValue(undefined) },
    } as any;

    const result = await getUserFromRequest(request);
    expect(result).toBeNull();
  });

  it('returns null for invalid tokens', async () => {
    const request = {
      headers: { get: vi.fn().mockReturnValue('Bearer invalid.token.value') },
      cookies: { get: vi.fn().mockReturnValue(undefined) },
    } as any;

    const result = await getUserFromRequest(request);
    expect(result).toBeNull();
  });

  it('returns a user when a valid token is provided in the Authorization header', async () => {
    const token = createAuthToken({ userId: user.id, email: user.email, role: user.role } as any, 60);
    (db.user.findUnique as unknown as ReturnType<typeof vi.fn>).mockResolvedValue(user);

    const request = {
      headers: { get: vi.fn((key: string) => (key === 'authorization' ? `Bearer ${token}` : null)) },
      cookies: { get: vi.fn().mockReturnValue(undefined) },
    } as any;

    const result = await getUserFromRequest(request);
    expect(result).toEqual(user);
    expect(db.user.findUnique).toHaveBeenCalledWith({ where: { id: user.id } });
  });

  it('returns a 401 NextResponse when requireUser is called without a valid token', async () => {
    const request = {
      headers: { get: vi.fn().mockReturnValue(null) },
      cookies: { get: vi.fn().mockReturnValue(undefined) },
    } as any;

    const result = await requireUser(request);
    expect((result as any).status).toBe(401);
  });
});
