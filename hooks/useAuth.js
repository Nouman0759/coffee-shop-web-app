"use client";

import { useContext } from "react";
import { AuthContext } from "@/context/AuthContext";

// AuthContext (context/AuthContext.jsx) hydrates from /api/auth/me and
// exposes { user, loading, login, register, logout }. This hook is the
// one place components read/act on auth state from.
export function useAuth() {
  return useContext(AuthContext);
}
