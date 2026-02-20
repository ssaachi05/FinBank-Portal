/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("finbank_token") || "");
  const [trustScore, setTrustScore] = useState(() => {
    const value = Number(localStorage.getItem("finbank_trust_score"));
    return Number.isFinite(value) && value > 0 ? value : 80;
  });
  const [deviceId] = useState("DEVICE-784392");

  const login = ({ token: nextToken, trustScore: nextTrustScore }) => {
    setToken(nextToken);
    setTrustScore(nextTrustScore);
    localStorage.setItem("finbank_token", nextToken);
    localStorage.setItem("finbank_trust_score", String(nextTrustScore));
  };

  const logout = () => {
    setToken("");
    setTrustScore(80);
    localStorage.removeItem("finbank_token");
    localStorage.removeItem("finbank_trust_score");
  };

  const updateTrustScore = (nextTrustScore) => {
    setTrustScore(nextTrustScore);
    localStorage.setItem("finbank_trust_score", String(nextTrustScore));
  };

  const value = useMemo(
    () => ({
      token,
      trustScore,
      deviceId,
      login,
      logout,
      updateTrustScore,
    }),
    [token, trustScore, deviceId]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
