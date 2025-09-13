import { createContext, useState, useEffect } from "react";

const AdminAuthContext = createContext();

export default function AdminAuthProvider({ children }) {
  const [adminToken, setAdminToken] = useState(
    () => localStorage.getItem("adminToken") || null
  );
  const [isAuthenticated, setIsAuthenticated] = useState(!!adminToken);

  useEffect(() => {
    if (adminToken) {
      localStorage.setItem("adminToken", adminToken);
      setIsAuthenticated(true);
    } else {
      localStorage.removeItem("adminToken");
      setIsAuthenticated(false);
    }
  }, [adminToken]);

  const login = (token) => setAdminToken(token);
  const logout = () => setAdminToken(null);

  return (
    <AdminAuthContext.Provider
      value={{ adminToken, isAuthenticated, login, logout }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export { AdminAuthContext };
