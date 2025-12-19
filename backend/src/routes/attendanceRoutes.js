// backend/src/routes/attendanceRoutes.js
import express from "express";
import { protect } from "../middleware/roleAuth.js";
import User from "../models/User.js";

const router = express.Router();
router.use(protect);

router.get("/", async (req, res) => {
  const users = await User.find().select("name email role lastLogin isOnline");
  res.json(users);
});

export default router;