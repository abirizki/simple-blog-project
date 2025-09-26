import React, { useState } from "react";
import api from "../services/api";

export default function Navbar({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      const res = await api.post("/auth/login", { username, password });
      localStorage.setItem("token", res.data.access_token);
      onLogin();
      alert("Logged in");
    } catch (err) {
      alert("Login failed");
    }
  };

  const register = async () => {
    try {
      await api.post("/auth/register", { username, password });
      alert("Registered — now log in");
    } catch (err) {
      alert("Register failed: " + err.response?.data?.detail || err.message);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    alert("Logged out");
  };

  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 12 }}>
      <input placeholder="username" value={username} onChange={(e) => setUsername(e.target.value)} />
      <input placeholder="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button onClick={login}>Login</button>
      <button onClick={register}>Register</button>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
