import { createContext, useContext, useEffect, useState } from 'react';
import { DEMO_ACCOUNTS } from '../data/demoAccounts';
import {
  clearActiveSession,
  ensureSeedData,
  getActiveSession,
  resetAllDemoData,
  setActiveSession,
  updateMemberTier,
} from '../services/storageService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    ensureSeedData();
    return getActiveSession();
  });

  useEffect(() => {
    ensureSeedData();
  }, []);

  function loginWithCredentials(email, password) {
    const normalizedEmail = String(email || '').trim().toLowerCase();
    const matched = DEMO_ACCOUNTS.find(
      (acc) => acc.email.toLowerCase() === normalizedEmail && acc.password === password
    );
    if (!matched) {
      return {
        ok: false,
        error: 'Email atau kata sandi demo tidak sesuai. Silakan cek kembali atau gunakan tombol Quick Login.',
      };
    }
    const session = setActiveSession(matched);
    setUser(session);
    return { ok: true, user: session };
  }

  function quickLogin(accountId) {
    const matched = DEMO_ACCOUNTS.find((acc) => acc.id === accountId);
    if (!matched) {
      return { ok: false, error: 'Akun demo tidak ditemukan.' };
    }
    const session = setActiveSession(matched);
    setUser(session);
    return { ok: true, user: session };
  }

  function logout() {
    clearActiveSession();
    setUser(null);
  }

  function changeMemberTier(newTier) {
    if (!user || user.role !== 'member') return null;
    const updated = updateMemberTier(user.id, newTier);
    setUser(updated);
    return updated;
  }

  function refreshSession() {
    setUser(getActiveSession());
  }

  function resetDemo() {
    resetAllDemoData();
    setUser(getActiveSession());
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        loginWithCredentials,
        quickLogin,
        logout,
        changeMemberTier,
        refreshSession,
        resetDemo,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth harus digunakan di dalam AuthProvider.');
  }
  return ctx;
}
