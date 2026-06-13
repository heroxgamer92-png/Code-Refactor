import { createContext, useContext, useState, useEffect, useCallback, useMemo, type ReactNode } from "react";
import { getPremiumStatus, type PremiumStatus } from "@workspace/premium";

export interface User {
  id: number;
  name: string;
  email: string;
  role: "user" | "owner";
  xp: number;
  level: number;
  streak: number;
  bio?: string;
  avatar_url?: string;
  created_at?: string;
  last_login?: string;
  premium_plan?: string | null;
  premium_expires_at?: string | null;
}

interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  isOwner: boolean;
}

interface AuthContextValue extends AuthState {
  premiumStatus: PremiumStatus;
  isPremium: boolean;
  login: (email: string, password: string) => Promise<{ user: User; isNew: boolean }>;
  register: (name: string, email: string, password: string) => Promise<{ user: User; isNew: boolean }>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const TOKEN_KEY = "zm_auth_token";
const OWNER_EMAIL = "heroxgamer92@gmail.com";

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({ user: null, token: null, loading: true, isOwner: false });

  const setUser = useCallback((user: User | null, token: string | null) => {
    setState({ user, token, loading: false, isOwner: user?.email === OWNER_EMAIL || user?.role === "owner" });
  }, []);

  const refreshUser = useCallback(async () => {
    const saved = localStorage.getItem(TOKEN_KEY);
    if (!saved) { setState({ user: null, token: null, loading: false, isOwner: false }); return; }
    try {
      const r = await fetch("/api/auth/me", { headers: { Authorization: `Bearer ${saved}` } });
      if (r.ok) {
        const user: User = await r.json();
        setUser(user, saved);
      } else {
        localStorage.removeItem(TOKEN_KEY);
        setState({ user: null, token: null, loading: false, isOwner: false });
      }
    } catch {
      setState((s) => ({ ...s, loading: false }));
    }
  }, [setUser]);

  useEffect(() => { refreshUser(); }, [refreshUser]);

  const login = useCallback(async (email: string, password: string) => {
    const r = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await r.json();
    if (!r.ok) throw new Error(data.error ?? "login_failed");
    localStorage.setItem(TOKEN_KEY, data.token);
    setUser(data.user, data.token);
    return { user: data.user as User, isNew: Boolean(data.user?.isNew) };
  }, [setUser]);

  const register = useCallback(async (name: string, email: string, password: string) => {
    const r = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await r.json();
    if (!r.ok) throw new Error(data.error ?? "register_failed");
    localStorage.setItem(TOKEN_KEY, data.token);
    setUser(data.user, data.token);
    return { user: data.user as User, isNew: true };
  }, [setUser]);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setState({ user: null, token: null, loading: false, isOwner: false });
    fetch("/api/auth/logout", { method: "POST", headers: { Authorization: `Bearer ${state.token}` } }).catch(() => {});
  }, [state.token]);

  const premiumStatus = useMemo(() => getPremiumStatus(state.user), [state.user]);
  const value = useMemo<AuthContextValue>(
    () => ({ ...state, premiumStatus, isPremium: premiumStatus.isPremium, login, register, logout, refreshUser }),
    [state, premiumStatus, login, register, logout, refreshUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}

export function getToken(): string | null {
  try { return localStorage.getItem(TOKEN_KEY); } catch { return null; }
}
