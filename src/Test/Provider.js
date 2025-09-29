
import React, { useState } from "react";
import AuthContext from "./Context";

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState({ isLoggedIn: false, name: "" });

  const login = () => {
    setUser({ isLoggedIn: true, name: "Alice" });
  };

  const logout = () => {
    setUser({ isLoggedIn: false, name: "" });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
