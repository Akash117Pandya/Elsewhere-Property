/**
 * Demo-only administrative authentication for the Elsewhere frontend prototype.
 *
 * Production MUST replace this with server-side authentication (FastAPI) using
 * secure password hashing (bcrypt/argon2), HTTP-only cookies or short-lived
 * tokens, and server-side role checks. Frontend checks here are a UX guard only.
 */

const ADMIN_SESSION_KEY = 'stayscape:admin-session';
const ADMIN_AUDIT_KEY = 'stayscape:admin-audit-log';
const ADMIN_USER_OVERRIDES_KEY = 'stayscape:admin-user-overrides';
const ADMIN_PROPERTY_OVERRIDES_KEY = 'stayscape:admin-property-overrides';
const ADMIN_STAYCARE_KEY = 'stayscape_staycare_requests';
const ADMIN_SESSION_MINUTES = 30;

// Demo-only credentials. Never ship plaintext credentials in production.
export const ADMIN_DEMO_CREDENTIALS = {
  username: 'admin117',
  password: 'admin117',
};

export function loginAdmin(username, password) {
  const u = String(username || '').trim();
  const p = String(password || '');
  if (u === ADMIN_DEMO_CREDENTIALS.username && p === ADMIN_DEMO_CREDENTIALS.password) {
    const expiresAt = Date.now() + ADMIN_SESSION_MINUTES * 60 * 1000;
    try {
      window.localStorage.setItem(
        ADMIN_SESSION_KEY,
        JSON.stringify({ username: u, expiresAt })
      );
    } catch {
      // ignore
    }
    logAudit('admin.login', 'admin', { username: u });
    return { ok: true };
  }
  return { ok: false, error: 'Invalid administrator credentials.' };
}

export function getAdminSession() {
  try {
    const raw = window.localStorage.getItem(ADMIN_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.expiresAt || Date.now() > parsed.expiresAt) {
      clearAdminSession();
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function clearAdminSession() {
  try {
    window.localStorage.removeItem(ADMIN_SESSION_KEY);
  } catch {
    // ignore
  }
}

export function isAdminAuthenticated() {
  return Boolean(getAdminSession());
}

export function refreshAdminSession() {
  const session = getAdminSession();
  if (!session) return null;
  const expiresAt = Date.now() + ADMIN_SESSION_MINUTES * 60 * 1000;
  try {
    window.localStorage.setItem(
      ADMIN_SESSION_KEY,
      JSON.stringify({ username: session.username, expiresAt })
    );
  } catch {
    // ignore
  }
  return { ...session, expiresAt };
}

export function logAudit(action, target, details = {}) {
  try {
    const log = JSON.parse(window.localStorage.getItem(ADMIN_AUDIT_KEY) || '[]');
    log.unshift({
      id: `audit-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toISOString(),
      action,
      target,
      details,
    });
    window.localStorage.setItem(ADMIN_AUDIT_KEY, JSON.stringify(log.slice(0, 200)));
  } catch {
    // ignore
  }
}

export function getAuditLog() {
  try {
    return JSON.parse(window.localStorage.getItem(ADMIN_AUDIT_KEY) || '[]');
  } catch {
    return [];
  }
}

export function getUserOverrides() {
  try {
    return JSON.parse(window.localStorage.getItem(ADMIN_USER_OVERRIDES_KEY) || '{}');
  } catch {
    return {};
  }
}

export function saveUserOverrides(overrides) {
  try {
    window.localStorage.setItem(ADMIN_USER_OVERRIDES_KEY, JSON.stringify(overrides));
  } catch {
    // ignore
  }
}

export function getPropertyOverrides() {
  try {
    return JSON.parse(window.localStorage.getItem(ADMIN_PROPERTY_OVERRIDES_KEY) || '{}');
  } catch {
    return {};
  }
}

export function savePropertyOverrides(overrides) {
  try {
    window.localStorage.setItem(ADMIN_PROPERTY_OVERRIDES_KEY, JSON.stringify(overrides));
  } catch {
    // ignore
  }
}

export function getStayCareTickets() {
  try {
    return JSON.parse(window.localStorage.getItem(ADMIN_STAYCARE_KEY) || '[]');
  } catch {
    return [];
  }
}

export function saveStayCareTickets(tickets) {
  try {
    window.localStorage.setItem(ADMIN_STAYCARE_KEY, JSON.stringify(tickets));
  } catch {
    // ignore
  }
}