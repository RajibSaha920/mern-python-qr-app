import React, { useState } from "react";
import axios from "axios";

function QRForm() {
  const [data, setData] = useState("");
  const [qrUrl, setQrUrl] = useState("");

  const handleGenerate = async () => {
    try {
      const res = await axios.post(
        "http://localhost:8000/create-qr", // 🔥 Express backend
        { data },
        { responseType: "blob" },
      );

      const url = URL.createObjectURL(res.data);
      setQrUrl(url);
    } catch (err) {
      console.error("Frontend Error:", err);
      alert("Failed to generate QR code");
    }
  };

  return (
    <div>
      <input
        type="text"
        value={data}
        onChange={(e) => setData(e.target.value)}
        placeholder="Enter text"
      />
      <button onClick={handleGenerate}>Generate QR</button>

      {qrUrl && <img src={qrUrl} alt="QR" />}
    </div>
  );
}

export default QRForm;
