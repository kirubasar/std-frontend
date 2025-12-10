import { createContext, useContext, useEffect, useState } from "react";
import authServices from "../services/authServices";
import { setAuthToken } from "../services/instance";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const savedToken = localStorage.getItem("token");

    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedToken) setAuthToken(savedToken);

    setLoading(false);
  }, []);

  const login = (userData, token) => {

  localStorage.removeItem("token");
  setAuthToken(null);

  
  setUser(userData);
  localStorage.setItem("user", JSON.stringify(userData));

  if (token) {
    localStorage.setItem("token", token);
    setAuthToken(token);
  }
};


  const logout = async () => {
  try {
    await authServices.logout();
  } catch {}

  setUser(null);
  localStorage.removeItem("user");
  localStorage.removeItem("token");
  setAuthToken(null); // ❗ VERY IMPORTANT
};

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

// ✅ REQUIRED FOR YOUR PROJECT (fixes the error)
export default AuthProvider;
