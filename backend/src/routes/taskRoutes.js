import express from "express";
import { protect, restrictTo } from "../middleware/roleAuth.js";
import { getTasks, createTask, updateTaskStatus } from "../controllers/taskController.js";

const router = express.Router();
router.use(protect);

router.get("/", getTasks);
router.post("/", restrictTo("secretary", "ceo"), createTask);
router.put("/:id/status", updateTaskStatus);

export default router;