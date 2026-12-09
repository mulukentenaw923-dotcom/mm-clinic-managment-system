import { createContext, useContext, useMemo, useState } from "react";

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
