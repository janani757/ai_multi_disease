import React from "react";
import Sidebar from "./Sidebar";
import Navbar from "./navbar";

function Layout({ children }) {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div
        style={{
          flex: 1,
          padding: "20px",
          marginLeft: "250px",
          background: "#ffffff",
          minHeight: "100vh",
          color: "black",
        }}
      >
        <Navbar />

        <h1>LAYOUT IS WORKING</h1>

        {children}
      </div>
    </div>
  );
}

export default Layout;