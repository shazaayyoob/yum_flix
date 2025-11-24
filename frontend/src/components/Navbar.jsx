import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{
      backgroundColor: "#FFA07A",
      padding: "20px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      borderBottom: "4px solid #FFD700"
    }}>
      <h1 style={{ color: "#FFD700", fontSize: "32px" }}>Foodflix</h1>

      <div>
        <Link to="/" style={{ margin: "0 15px", color: "white", fontSize: "18px" }}>Home</Link>
        <Link to="/favorites" style={{ margin: "0 15px", color: "white", fontSize: "18px" }}>Favorites</Link>
      </div>
    </nav>
  );
}