import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import ticketRoutes from "./routes/ticketRoutes.js";

const app = express();

// Allow Angular frontend
app.use(
  cors({
    origin: "http://localhost:4200",
  })
);

// Read JSON request bodies
app.use(express.json());

// Home API
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to SmartDesk Backend API",
  });
});

// Health API
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "SmartDesk backend is running successfully",
  });
});

// Authentication routes
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/tickets", ticketRoutes);

export default app;