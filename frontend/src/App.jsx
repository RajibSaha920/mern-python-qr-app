import { useState } from "react";
import QRForm from "./components/QRForm";
import "./styles.css";

function App() {
  return (
    <div className="app-container">
      <div className="card">
        <h2 className="title">QR Code Generator</h2>
        <p className="subtitle">Generate your QR instantly 🚀</p>
        <QRForm />
      </div>
    </div>
  );
}

export default App;
