// backend/src/server.js  ← THIS IS THE ONLY ONE THAT MATTERS
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import { Server } from "socket.io";           // ← NEW
import http from "http";                       // ← NEW
import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import walletRoutes from "./routes/walletRoutes.js";
import attendanceRoutes from "./routes/attendanceRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/wallet", walletRoutes);
app.use("/api/attendance", attendanceRoutes);

app.get("/api/test", (req, res) => {
  res.json({ message: "Backend is ALIVE!" });
});

// MongoDB
mongoose.connect(process.env.MONGO_URI || 5000)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("MongoDB Error:", err));

// CREATE HTTP SERVER + SOCKET.IO
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);
  
  socket.on("join", (userId) => {
    socket.join(userId);
    console.log(`User ${userId} joined their room`);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

// Make io accessible in controllers
app.set("io", io);

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log("--------------------------------------------------");
  console.log("TASKFLOW PRO BACKEND IS RUNNING");
  console.log(`http://localhost:${PORT}`);
  console.log(`Test: http://localhost:${PORT}/api/test`);
  console.log("Real-time notifications: ACTIVE");
  console.log("--------------------------------------------------");
});
