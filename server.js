
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Homepage test route
app.get("/", (req, res) => {
  res.send("SIDE B API is running!");
});

// Backend health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "SIDE B backend is working."
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`SIDE B server running at http://localhost:${PORT}`);
});
