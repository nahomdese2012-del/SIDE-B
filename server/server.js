import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("SIDE B API is running!");
});

app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "SIDE B backend is working."
    });
});

app.listen(PORT, () => {
    console.log(`SIDE B server running at http://localhost:${PORT}`);
});
