import React, { useState } from "react";

export default function Topbar() {

  const [dark, setDark] = useState(true);

  const toggleTheme = () => {

    setDark(!dark);

    document.body.style.background =
      dark ? "#f9fafb" : "#0f172a";

    document.body.style.color =
      dark ? "black" : "white";
  };

  return (

    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "10px",
        background: "#1f2937",
        color: "white"
      }}
    >

      <h3>🏥 AI Hospital SaaS</h3>

      <button onClick={toggleTheme}>
        {dark ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>

    </div>

  );
}