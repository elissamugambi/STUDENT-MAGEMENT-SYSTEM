import { describe, expect, it } from 'vitest';
import { createAuthToken, verifyAuthToken } from './auth';

describe('auth token helpers', () => {
  it('creates and verifies a signed token', () => {
    const token = createAuthToken({ userId: 'user-1', email: 'admin@example.com', role: 'SCHOOL_ADMIN' }, 60);
    const payload = verifyAuthToken(token);

    expect(payload.userId).toBe('user-1');
    expect(payload.role).toBe('SCHOOL_ADMIN');
    expect(payload.exp).toBeGreaterThan(payload.iat);
  });

  it('rejects expired tokens', () => {
    const expiredToken = createAuthToken({ userId: 'user-2', email: 'student@example.com', role: 'STUDENT' }, -1);

    expect(() => verifyAuthToken(expiredToken)).toThrow('Token expired');
  });
});
