require("dotenv").config();
const express = require("express");
const cors = require("cors");
const aiRoutes = require("./routes/aiRoutes");
const PORT = process.env.PORT || 5000;
const cors = require("cors");

app.use(cors({
  origin: "*",
  credentials: true
}));
const authRoutes = require("./routes/authRoutes");
const capsuleRoutes = require("./routes/capsuleRoutes");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/ai", aiRoutes);
app.get("/", (req, res) => {
  res.send("Digital Time Capsule API running");
});

app.use("/api/auth", authRoutes);
app.use("/api/capsules", capsuleRoutes);
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong" });
});


app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});