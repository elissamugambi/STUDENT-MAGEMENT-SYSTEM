type Key = string;

const WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS = 10; // per IP per window

const store = new Map<Key, { count: number; resetAt: number }>();

export function getRequestKey(route: string, identifier: string) {
  return `${route}:${identifier}`;
}

export function isRateLimited(key: Key) {
  const now = Date.now();
  const entry = store.get(key);
  if (!entry) {
    store.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  if (now > entry.resetAt) {
    store.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  if (entry.count >= MAX_REQUESTS) return true;

  entry.count += 1;
  return false;
}

export function getRateLimitInfo(key: Key) {
  const entry = store.get(key);
  if (!entry) return { remaining: MAX_REQUESTS, resetInMs: WINDOW_MS };
  return { remaining: Math.max(0, MAX_REQUESTS - entry.count), resetInMs: Math.max(0, entry.resetAt - Date.now()) };
}
