
import express from "express";
import cors from "cors";

const app = express();

// 1. Create Express application
// 2. Allow Angular frontend to communicate with backend
app.use(
  cors({
    origin: "http://localhost:4200"
  })
);

// 3. Parse incoming JSON data
app.use(express.json());

// 4. Welcome API
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to SmartDesk Backend API"
  });
});

// 5. Health check API
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "SmartDesk backend is running successfully"
  });
});

// Export Express application
export default app;
