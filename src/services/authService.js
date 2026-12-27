/**
 * Mock authentication service for the frontend demo.
 *
 * This is the only place that touches browser storage for accounts and sessions.
 * When a FastAPI backend is ready, replace these functions with fetch calls to
 * /auth/login, /auth/register and /auth/me. The AuthContext API can stay the same.
 */

const USERS_KEY = 'stayscape:users';
const SESSION_KEY = 'stayscape:session';
const TEMP_SESSION_KEY = 'stayscape:session-temp';

export const DEMO_CREDENTIALS = {
  email: 'demo@stayscape.in',
  password: 'stayscape123',
};

export const DEFAULT_SETTINGS = {
  emailNotifications: true,
  promotionalNotifications: false,
  shareEmailWithHost: true,
  privateProfile: false,
};

const BASE_USER = {
  role: 'guest',
  hostProfile: null,
  country: 'India',
  dateOfBirth: '',
  gender: '',
  photo: '',
  city: '',
  preferences: [],
  provider: 'password',
  settings: DEFAULT_SETTINGS,
};

const DEMO_USER = {
  ...BASE_USER,
  id: 'demo-user',
  name: 'Aarav Mehta',
  email: DEMO_CREDENTIALS.email,
  password: DEMO_CREDENTIALS.password,
  phone: '+91 98450 12345',
  city: 'Bengaluru',
  preferences: ['Hills', 'Heritage', 'Beach'],
  joinedAt: '2025-11-08T09:30:00.000Z',
};

export const normalizeUser = (user = {}) => ({
  ...BASE_USER,
  ...user,
  settings: { ...DEFAULT_SETTINGS, ...(user.settings || {}) },
  preferences: Array.isArray(user.preferences) ? user.preferences : [],
});

export const sanitizeUser = ({ password: _password, ...rest } = {}) =>
  normalizeUser(rest);

export function readUsers() {
  let stored = [];
  try {
    const parsed = JSON.parse(window.localStorage.getItem(USERS_KEY) || '[]');
    stored = Array.isArray(parsed) ? parsed : [];
  } catch {
    stored = [];
  }

  const users = stored.map(normalizeUser);
  const demoIndex = users.findIndex(
    (user) => user.email.toLowerCase() === DEMO_USER.email
  );
  if (demoIndex === -1) {
    users.unshift(normalizeUser(DEMO_USER));
  } else if (users[demoIndex].password === undefined) {
    users[demoIndex] = {
      ...users[demoIndex],
      password: DEMO_CREDENTIALS.password,
    };
  }
  return users;
}

export function saveUsers(users) {
  try {
    window.localStorage.setItem(USERS_KEY, JSON.stringify(users.map(normalizeUser)));
  } catch {
    // Storage can be full or blocked. The in-memory state keeps working.
  }
}

export function findUserByEmail(users, email) {
  const clean = String(email || '').trim().toLowerCase();
  return users.find((user) => user.email.toLowerCase() === clean) || null;
}

export function makeUser({
  name,
  email,
  password = '',
  phone = '',
  role = 'guest',
  provider = 'password',
}) {
  return normalizeUser({
    ...BASE_USER,
    id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: String(name || '').trim(),
    email: String(email || '').trim().toLowerCase(),
    password,
    phone: String(phone || '').trim(),
    role,
    provider,
    joinedAt: new Date().toISOString(),
  });
}

export const GOOGLE_DEMO_USER = {
  ...BASE_USER,
  id: 'google-demo-user',
  name: 'Priya Nair',
  email: 'priya.nair@gmail.com',
  password: '',
  phone: '+91 99000 12345',
  provider: 'google',
  joinedAt: new Date().toISOString(),
};

export function getSession() {
  try {
    const remembered = window.localStorage.getItem(SESSION_KEY);
    if (remembered) return { email: remembered, remembered: true };
    const temporary = window.sessionStorage.getItem(TEMP_SESSION_KEY);
    if (temporary) return { email: temporary, remembered: false };
  } catch {
    // Ignore unavailable storage.
  }
  return null;
}

export function persistSession(email, remember = true) {
  try {
    window.localStorage.removeItem(SESSION_KEY);
    window.sessionStorage.removeItem(TEMP_SESSION_KEY);
    if (!email) return;
    if (remember) window.localStorage.setItem(SESSION_KEY, email);
    else window.sessionStorage.setItem(TEMP_SESSION_KEY, email);
  } catch {
    // Session stays in React state if storage is blocked.
  }
}

export function updateSessionEmail(email) {
  try {
    if (window.localStorage.getItem(SESSION_KEY)) {
      window.localStorage.setItem(SESSION_KEY, email);
    }
    if (window.sessionStorage.getItem(TEMP_SESSION_KEY)) {
      window.sessionStorage.setItem(TEMP_SESSION_KEY, email);
    }
  } catch {
    // Ignore unavailable storage.
  }
}

export function clearSession() {
  try {
    window.localStorage.removeItem(SESSION_KEY);
    window.sessionStorage.removeItem(TEMP_SESSION_KEY);
  } catch {
    // Ignore unavailable storage.
  }
}
