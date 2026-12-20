import { createContext, useContext, useMemo, useState } from "react";
<<<<<<< HEAD
import { login as loginRequest } from "../api/authApi";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem("mau_token");
    const savedUser = localStorage.getItem("mau_user");
    if (!token || token === "demo-token" || !savedUser) {
      localStorage.removeItem("mau_token");
      localStorage.removeItem("mau_user");
      return null;
    }
    return JSON.parse(savedUser);
  });

  const login = async (email, password) => {
    const { data } = await loginRequest({ email, password });
    const nextUser = data.user;
    localStorage.setItem("mau_token", data.token);
=======

const AuthContext = createContext(null);

const defaultUser = {
  name: "Aisha Bello",
  role: "Administrator",
  email: "aisha.bello@mau.edu.ng",
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("mau_user");
    return saved ? JSON.parse(saved) : null;
  });

  const login = (email, password) => {
    const role = email.toLower?.().includes("admin")
      ? "Administrator"
      : "Clinic Staff";
    const nextUser = { ...defaultUser, email, role };
    localStorage.setItem("mau_token", "demo-token");
>>>>>>> 6a0c6977ae348d2df85b2850f0d4ec8b4aea11bd
    localStorage.setItem("mau_user", JSON.stringify(nextUser));
    setUser(nextUser);
    return nextUser;
  };

  const logout = () => {
    localStorage.removeItem("mau_token");
    localStorage.removeItem("mau_user");
    setUser(null);
  };

  const value = useMemo(
    () => ({ user, isAuthenticated: Boolean(user), login, logout }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
