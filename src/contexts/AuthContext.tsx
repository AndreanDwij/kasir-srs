"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";

const DUMMY_USER = { username: "kasir", password: "123456" };

interface AuthState {
  isLoggedIn: boolean;
  loginError: string;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthState | null>(null);

function getInitialSession(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem("kasir_session") === "active";
  } catch {
    return false;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(getInitialSession);
  const [loginError, setLoginError] = useState("");

  const login = useCallback((username: string, password: string): boolean => {
    setLoginError("");

    if (!username.trim()) {
      setLoginError("Username harus diisi");
      return false;
    }
    if (!password.trim()) {
      setLoginError("Password harus diisi");
      return false;
    }

    if (username.trim() !== DUMMY_USER.username || password !== DUMMY_USER.password) {
      setLoginError("Username atau password salah");
      return false;
    }

    localStorage.setItem("kasir_session", "active");
    setIsLoggedIn(true);
    return true;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("kasir_session");
    setIsLoggedIn(false);
  }, []);

  return (
    <AuthContext.Provider value={{ isLoggedIn, loginError, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
