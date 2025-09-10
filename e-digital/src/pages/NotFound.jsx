import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div style={{ padding: 80, textAlign: "center" }}>
      <h1 style={{ fontSize: 48, margin: 0 }}>404</h1>
      <p style={{ marginTop: 12 }}>Page not found.</p>
      <p style={{ marginTop: 18 }}>
        <Link to="/" style={{ color: "#0b76ef", textDecoration: "none" }}>
          Go back home
        </Link>
      </p>
    </div>
  );
}
