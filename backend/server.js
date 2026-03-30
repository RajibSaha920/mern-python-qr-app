const express = require("express");
const cors = require("cors");
const qrRoutes = require("./routes/qrRoutes");
const mongoose = require("mongoose");
const app = express();

app.use(cors());
app.use(express.json());



mongoose.connect("mongodb://127.0.0.1:27017/qrapp")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.log("MongoDB Error ❌", err));


app.use("/", qrRoutes);

app.listen(8000, () => {
  console.log("Backend running on port 8000");
});
