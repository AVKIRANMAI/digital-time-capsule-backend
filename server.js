require("dotenv").config();
const express = require("express");
const aiRoutes = require("./routes/aiRoutes");
const PORT = process.env.PORT || 5000;
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const capsuleRoutes = require("./routes/capsuleRoutes");

const app = express();

// middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // parse URL-encoded bodies

// API routes
app.use("/api/ai", aiRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/capsules", capsuleRoutes);

// health check / root
app.get("/", (req, res) => {
  res.send("Digital Time Capsule API running");
});

// catch all for unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "Endpoint not found" });
});

// error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong" });
});

// start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});