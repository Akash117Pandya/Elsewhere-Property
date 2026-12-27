import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  clearAdminSession,
  getAdminSession,
  loginAdmin,
  refreshAdminSession,
} from '../services/adminService';

const AdminAuthContext = createContext(null);

export function AdminAuthProvider({ children }) {
  const [session, setSession] = useState(() => getAdminSession());

  useEffect(() => {
    const interval = setInterval(() => {
      const s = getAdminSession();
      if (!s) setSession(null);
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const login = useCallback((username, password) => {
    const result = loginAdmin(username, password);
    if (result.ok) setSession(getAdminSession());
    return result;
  }, []);

  const logout = useCallback(() => {
    clearAdminSession();
    setSession(null);
  }, []);

  const touch = useCallback(() => {
    const s = refreshAdminSession();
    if (s) setSession(s);
  }, []);

  const value = useMemo(
    () => ({
      admin: session ? { username: session.username, expiresAt: session.expiresAt } : null,
      isAdminAuthenticated: Boolean(session),
      login,
      logout,
      touch,
    }),
    [session, login, logout, touch]
  );

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (!context) throw new Error('useAdminAuth must be used inside AdminAuthProvider');
  return context;
}