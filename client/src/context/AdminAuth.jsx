// src/context/AdminAuth.jsx
import React, { createContext, useContext, useEffect, useState } from "react";

const AdminAuthContext = createContext(null);

// Provider component
function AdminAuthProvider({ children }) {
  const [adminToken, setAdminToken] = useState(() => {
    try {
      return localStorage.getItem("adminToken") || null;
    } catch {
      return null;
    }
  });

  const [isAuthenticated, setIsAuthenticated] = useState(Boolean(adminToken));

  useEffect(() => {
    if (adminToken) {
      try {
        localStorage.setItem("adminToken", adminToken);
      } catch {}
      setIsAuthenticated(true);
    } else {
      try {
        localStorage.removeItem("adminToken");
      } catch {}
      setIsAuthenticated(false);
    }
  }, [adminToken]);

  // login / logout helpers
  const login = (token) => setAdminToken(token);
  const logout = () => setAdminToken(null);

  const value = {
    adminToken,
    isAuthenticated,
    login,
    logout,
  };

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}

// Hook to consume the context
function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    // If used outside provider, return a minimal fallback so code won't crash silently.
    // You can also throw an error to make issues explicit:
    throw new Error("useAdminAuth must be used within AdminAuth.Provider");
  }
  return ctx;
}

// SINGLE default export (object with Provider + hook)
const AdminAuth = {
  Provider: AdminAuthProvider,
  useAdminAuth,
};

export default AdminAuth;
