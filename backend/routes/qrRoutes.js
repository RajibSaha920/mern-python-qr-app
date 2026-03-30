const express = require("express");
const router = express.Router();
const QR = require("../models/QR");
const axios = require("axios");

router.post("/create-qr", async (req, res) => {
  const { data } = req.body;

  try {
    console.log("Calling FastAPI...");

    const response = await axios.post(
      "http://localhost:8001/generate", // 🔥 FastAPI
      { data },
      { responseType: "arraybuffer" },
    );
    
     // Save QR info in MongoDB
    const qr = new QR({ data });
    await qr.save();

    console.log("Received from FastAPI");

    res.set("Content-Type", "image/png");
    res.send(response.data);
  } catch (err) {
    console.error("FULL ERROR:");
    console.error(err.response?.data); // 👈 very important
    console.error(err.message);
    res.status(500).json({ error: "Failed to create QR code" });
  }
});

module.exports = router;
