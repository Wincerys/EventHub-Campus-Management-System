import { useState, useEffect } from "react";
import { AuthContext } from "./authContextValue";

export function AuthProvider({ children }) {
  const [isAuthed, setIsAuthed] = useState(!!localStorage.getItem("authToken"));

  // Listen for storage changes (for cross-tab sync)
  useEffect(() => {
    const handleStorageChange = () => {
      setIsAuthed(!!localStorage.getItem("authToken"));
    };
    
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const login = () => {
    setIsAuthed(true);
  };

  const logout = () => {
    setIsAuthed(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthed, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

