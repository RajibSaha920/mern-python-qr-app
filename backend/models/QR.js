const mongoose = require("mongoose");
const qrSchema = new mongoose.Schema({
    data:String,
    createdAt: { type: Date, default: Date.now }
    });

// module.exports = mongoose.model("QR", qrSchema);

module.exports = mongoose.model("QR", qrSchema, "qrs");