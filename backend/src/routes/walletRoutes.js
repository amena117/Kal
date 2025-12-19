// backend/src/routes/walletRoutes.js
import express from "express";
import { protect } from "../middleware/roleAuth.js";
import Wallet from "../models/Wallet.js";

const router = express.Router();
router.use(protect);

router.get("/", async (req, res) => {
  let wallet = await Wallet.findOne({ user: req.user.id }).populate("transactions.task");
  if (!wallet) wallet = await Wallet.create({ user: req.user.id });
  res.json(wallet);
});

export default router;