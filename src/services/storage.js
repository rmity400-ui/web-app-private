export const SESSION_KEY = 'mit_offgrid_session';

export function getSession() {
  const session = localStorage.getItem(SESSION_KEY);
  if (!session) return null;
  try {
    const parsed = JSON.parse(session);
    if (parsed.expiresAt < Date.now()) {
      localStorage.removeItem(SESSION_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function createSession(rememberMe = false) {
  const duration = rememberMe ? 7 * 24 * 60 * 60 * 1000 : 2 * 60 * 60 * 1000;
  const session = {
    authenticated: true,
    expiresAt: Date.now() + duration
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export function destroySession() {
  localStorage.removeItem(SESSION_KEY);
}
