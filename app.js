import express from "express";
import sessionConfig from "./config/sessionConfig.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();

// Middleware
app.use(express.json());
app.use(sessionConfig);

// Routes
app.use("/", authRoutes);

export default app;