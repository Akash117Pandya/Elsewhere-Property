import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  DEMO_CREDENTIALS,
  GOOGLE_DEMO_USER,
  clearSession,
  findUserByEmail,
  getSession,
  makeUser,
  normalizeUser,
  persistSession,
  readUsers,
  sanitizeUser,
  saveUsers,
  updateSessionEmail,
} from '../services/authService';

const AuthContext = createContext(null);

/**
 * Central authentication state for the demo.
 * Accounts, sessions and profile data live in this browser only.
 */
export function AuthProvider({ children }) {
  const [users, setUsers] = useState(readUsers);
  const [user, setUser] = useState(() => {
    const session = getSession();
    if (!session) return null;
    const found = findUserByEmail(readUsers(), session.email);
    return found ? sanitizeUser(found) : null;
  });

  useEffect(() => {
    saveUsers(users);
  }, [users]);

  const login = useCallback(
    (email, password, options = {}) => {
      const remember = options.remember !== false;
      const found = findUserByEmail(users, email);
      if (!found || found.password !== password) {
        return {
          ok: false,
          error: 'That email and password do not match. Please try again.',
        };
      }
      persistSession(found.email, remember);
      setUser(sanitizeUser(found));
      return { ok: true, user: sanitizeUser(found) };
    },
    [users]
  );

  const register = useCallback(
    ({ name, email, password, phone = '' }) => {
      const cleanEmail = String(email || '').trim().toLowerCase();
      if (findUserByEmail(users, cleanEmail)) {
        return {
          ok: false,
          error: 'An account with this email already exists. Try logging in instead.',
        };
      }
      const newUser = makeUser({ name, email: cleanEmail, password, phone });
      setUsers((prev) => [...prev, newUser]);
      persistSession(newUser.email, true);
      setUser(sanitizeUser(newUser));
      return { ok: true, user: sanitizeUser(newUser) };
    },
    [users]
  );

  const continueWithGoogle = useCallback(() => {
    let found = findUserByEmail(users, GOOGLE_DEMO_USER.email);
    if (!found) {
      found = normalizeUser(GOOGLE_DEMO_USER);
      setUsers((prev) => [...prev, found]);
    }
    persistSession(found.email, true);
    setUser(sanitizeUser(found));
    return { ok: true, user: sanitizeUser(found) };
  }, [users]);

  const logout = useCallback(() => {
    clearSession();
    setUser(null);
  }, []);

  const updateProfile = useCallback(
    (updates) => {
      if (!user) return { ok: false, error: 'Please log in first.' };

      const allowed = [
        'name',
        'email',
        'phone',
        'city',
        'country',
        'dateOfBirth',
        'gender',
        'photo',
        'preferences',
      ];
      const clean = Object.fromEntries(
        Object.entries(updates).filter(([key]) => allowed.includes(key))
      );

      if (clean.email) {
        const nextEmail = String(clean.email).trim().toLowerCase();
        const other = users.find(
          (entry) =>
            entry.email.toLowerCase() === nextEmail &&
            entry.email.toLowerCase() !== user.email.toLowerCase()
        );
        if (other) {
          return { ok: false, error: 'Another account already uses that email address.' };
        }
        clean.email = nextEmail;
      }

      const record = users.find(
        (entry) => entry.email.toLowerCase() === user.email.toLowerCase()
      );
      if (!record) return { ok: false, error: 'We could not find your account.' };

      const nextUser = normalizeUser({ ...record, ...clean });
      setUsers((prev) =>
        prev.map((entry) =>
          entry.email.toLowerCase() === user.email.toLowerCase() ? nextUser : entry
        )
      );

      if (nextUser.email !== user.email) updateSessionEmail(nextUser.email);
      setUser(sanitizeUser(nextUser));
      return { ok: true, user: sanitizeUser(nextUser) };
    },
    [user, users]
  );

  const updateSettings = useCallback(
    (partial) => {
      if (!user) return { ok: false, error: 'Please log in first.' };
      const record = users.find(
        (entry) => entry.email.toLowerCase() === user.email.toLowerCase()
      );
      if (!record) return { ok: false, error: 'We could not find your account.' };
      const nextUser = normalizeUser({
        ...record,
        settings: { ...record.settings, ...partial },
      });
      setUsers((prev) =>
        prev.map((entry) =>
          entry.email.toLowerCase() === user.email.toLowerCase() ? nextUser : entry
        )
      );
      setUser(sanitizeUser(nextUser));
      return { ok: true };
    },
    [user]
  );

  const changePassword = useCallback(
    (currentPassword, nextPassword) => {
      if (!user) return { ok: false, error: 'Please log in first.' };
      const record = users.find(
        (entry) => entry.email.toLowerCase() === user.email.toLowerCase()
      );
      if (!record) return { ok: false, error: 'We could not find your account.' };
      if (record.password !== currentPassword) {
        return { ok: false, error: 'Your current password is not correct.' };
      }
      const nextRecord = normalizeUser({ ...record, password: nextPassword });
      setUsers((prev) =>
        prev.map((entry) =>
          entry.email.toLowerCase() === user.email.toLowerCase() ? nextRecord : entry
        )
      );
      return { ok: true };
    },
    [user, users]
  );

  const becomeHost = useCallback(
    (profile = {}) => {
      if (!user) return { ok: false, error: 'Please log in first.' };
      const record = users.find(
        (entry) => entry.email.toLowerCase() === user.email.toLowerCase()
      );
      if (!record) return { ok: false, error: 'We could not find your account.' };
      const nextUser = normalizeUser({
        ...record,
        role: 'host',
        hostProfile: {
          ...(record.hostProfile || {}),
          ...profile,
          registeredAt:
            record.hostProfile?.registeredAt || new Date().toISOString(),
        },
      });
      setUsers((prev) =>
        prev.map((entry) =>
          entry.email.toLowerCase() === user.email.toLowerCase() ? nextUser : entry
        )
      );
      setUser(sanitizeUser(nextUser));
      return { ok: true, user: sanitizeUser(nextUser) };
    },
    [user, users]
  );

  const deleteAccount = useCallback(() => {
    if (!user) return { ok: false, error: 'Please log in first.' };
    setUsers((prev) =>
      prev.filter((entry) => entry.email.toLowerCase() !== user.email.toLowerCase())
    );
    clearSession();
    setUser(null);
    return { ok: true };
  }, [user]);

  const value = useMemo(
    () => ({
      user,
      users,
      isAuthenticated: Boolean(user),
      isHost: user?.role === 'host',
      isDemoAuth: true,
      login,
      register,
      continueWithGoogle,
      logout,
      updateProfile,
      updateSettings,
      changePassword,
      becomeHost,
      deleteAccount,
      demoCredentials: DEMO_CREDENTIALS,
    }),
    [
      user,
      users,
      login,
      register,
      continueWithGoogle,
      logout,
      updateProfile,
      updateSettings,
      changePassword,
      becomeHost,
      deleteAccount,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
