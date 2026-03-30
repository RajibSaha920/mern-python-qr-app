import React, { useState } from "react";
import axios from "axios";

function QRForm() {
  const [data, setData] = useState("");
  const [qrUrl, setQrUrl] = useState("");

  const handleGenerate = async () => {
    if (!data) return alert("Enter some data to generate QR code");

    try {
      // Call Express backend (which calls FastAPI internally)
      const res = await axios.post(
        "http://localhost:8000/create-qr", // <-- Make sure Express is running here
        { data },
        { responseType: "blob" }, // Important for PNG image
      );

      // Convert binary data to object URL for <img>
      const url = URL.createObjectURL(res.data);
      setQrUrl(url);
    } catch (err) {
      console.error("Error generating QR code:", err);
      alert("Failed to generate QR code. Check backend is running.");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>QR Code Generator</h2>
      <input
        type="text"
        value={data}
        onChange={(e) => setData(e.target.value)}
        placeholder="Enter text or URL"
        style={{ width: "300px", marginRight: "10px" }}
      />
      <button onClick={handleGenerate}>Generate QR Code</button>

      {qrUrl && (
        <div style={{ marginTop: "20px" }}>
          <img src={qrUrl} alt="Generated QR Code" />
        </div>
      )}
    </div>
  );
}

export default QRForm;
