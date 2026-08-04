import { hash, compare } from 'bcryptjs';
import { createHmac, timingSafeEqual } from 'crypto';
import { UserRole } from '@/types';

const SALT_ROUNDS = 10;
const AUTH_SECRET = process.env.NEXTAUTH_SECRET || 'super-secret-key-change-this-in-production';

export interface AuthTokenPayload {
  userId: string;
  email: string;
  role: UserRole;
  iat: number;
  exp: number;
}

export function normalizeAuthToken(token?: string | null): string {
  if (!token) return '';
  return token.startsWith('Bearer ') ? token.slice(7).trim() : token.trim();
}

/**
 * Hashes a password using bcryptjs
 */
export async function hashPassword(password: string): Promise<string> {
  return hash(password, SALT_ROUNDS);
}

/**
 * Compares a plain password with its hash
 */
export async function comparePassword(password: string, hashedPassword: string): Promise<boolean> {
  return compare(password, hashedPassword);
}

/**
 * Creates a signed auth token that expires after the given number of seconds.
 */
export function createAuthToken(
  payload: Omit<AuthTokenPayload, 'iat' | 'exp'>,
  expiresInSeconds = 60 * 60 * 24 * 7
): string {
  const now = Math.floor(Date.now() / 1000);
  const tokenPayload: AuthTokenPayload = {
    ...payload,
    iat: now,
    exp: now + expiresInSeconds,
  };

  const payloadString = JSON.stringify(tokenPayload);
  const payloadBase64 = Buffer.from(payloadString).toString('base64url');
  const signature = createHmac('sha256', AUTH_SECRET).update(payloadBase64).digest('base64url');

  return `${payloadBase64}.${signature}`;
}

/**
 * Verifies a signed auth token and returns the decoded payload.
 */
export function verifyAuthToken(token: string): AuthTokenPayload {
  const [payloadBase64, signature] = token.split('.');

  if (!payloadBase64 || !signature) {
    throw new Error('Invalid token format');
  }

  const expectedSignature = createHmac('sha256', AUTH_SECRET)
    .update(payloadBase64)
    .digest('base64url');

  const signatureBuffer = Buffer.from(signature, 'base64url');
  const expectedBuffer = Buffer.from(expectedSignature, 'base64url');

  if (signatureBuffer.length !== expectedBuffer.length || !timingSafeEqual(signatureBuffer, expectedBuffer)) {
    throw new Error('Invalid token signature');
  }

  const payloadJson = Buffer.from(payloadBase64, 'base64url').toString('utf8');
  const payload = JSON.parse(payloadJson) as AuthTokenPayload;

  if (payload.exp < Math.floor(Date.now() / 1000)) {
    throw new Error('Token expired');
  }

  return payload;
}

/**
 * Validates password strength
 */
export function validatePasswordStrength(password: string): {
  isStrong: boolean;
  score: number;
  feedback: string[];
} {
  const feedback: string[] = [];
  let score = 0;

  if (password.length >= 8) {
    score += 1;
  } else {
    feedback.push('Password must be at least 8 characters long');
  }

  if (/[a-z]/.test(password)) {
    score += 1;
  } else {
    feedback.push('Include lowercase letters');
  }

  if (/[A-Z]/.test(password)) {
    score += 1;
  } else {
    feedback.push('Include uppercase letters');
  }

  if (/\d/.test(password)) {
    score += 1;
  } else {
    feedback.push('Include numbers');
  }

  if (/[!@#$%^&*]/.test(password)) {
    score += 1;
  } else {
    feedback.push('Include special characters (!@#$%^&*)');
  }

  return {
    isStrong: score >= 4,
    score,
    feedback,
  };
}
