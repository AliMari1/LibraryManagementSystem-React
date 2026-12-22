
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors({
    origin: [
        "http://localhost:5173",
        "http://localhost:5174"
    ]
}));

app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.send("NeonBook Backend is running!");
});

// API test route
app.get("/api/health", (req, res) => {
    res.json({
        message: "NeonBook API is working!"
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Backend running on port ${PORT}`);
});