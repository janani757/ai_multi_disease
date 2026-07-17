import React, { useState } from "react";

export default function Login({ onLogin }) {
  const [user, setUser] = useState("");

  return (
    <div className="login">
      <h2>🏥 Hospital Login</h2>

      <input
        placeholder="Enter Doctor Name"
        value={user}
        onChange={(e) => setUser(e.target.value)}
      />

      <button onClick={() => onLogin(user)}>
        Login
      </button>
    </div>
  );
}