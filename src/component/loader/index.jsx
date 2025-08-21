// src/components/LoadingSpinner.jsx
import React from "react";
import "./loader.less"; // Optional styling

export default function LoadingSpinner() {
  return (
    <div className="spinner-container">
      <div className="loading-spinner"></div>
    </div>
  );
}
