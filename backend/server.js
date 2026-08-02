import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import chatRoute from "./routes.js";

dotenv.config();

const app = express();

// ✅ Middlewares
app.use(cors());
app.use(express.json());

// ✅ Health check route (important for testing)
app.get("/", (req, res) => {
  res.send("🚀 Server is running...");
});

// ✅ API route
app.use("/chat", chatRoute);

// ❌ Handle unknown routes
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// ❌ Global error handler
app.use((err, req, res, next) => {
  console.error("GLOBAL ERROR:", err);
  res.status(500).json({ error: "Something went wrong" });
});

// ✅ Port fix
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});