"use client";

import { useState, useEffect } from "react";
import { User, AuthState } from "@/types/user";

const mockUser: User = {
  id: "r-1",
  name: "Ali Hamza",
  email: "ali@techcorp.com",
  company: "TechCorp Solutions",
  role: "HR Manager",
  createdAt: "2025-08-15T10:00:00Z",
};

export function useAuth(): AuthState & {
  login: (email: string, password: string) => void;
  logout: () => void;
} {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAuthenticated(true);
      setUser(mockUser);
      setLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const login = (email: string, password: string) => {
    void email;
    void password;
    setIsAuthenticated(true);
    setUser(mockUser);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
  };

  return { isAuthenticated, user, loading, login, logout };
}
