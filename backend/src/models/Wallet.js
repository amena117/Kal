// backend/src/models/Wallet.js
import mongoose from "mongoose";

const walletSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", unique: true },
  balance: { type: Number, default: 0 },
  totalEarned: { type: Number, default: 0 },
  transactions: [{
    task: { type: mongoose.Schema.Types.ObjectId, ref: "Task" },
    amount: Number,
    date: { type: Date, default: Date.now },
    quote: String
  }]
});

export default mongoose.model("Wallet", walletSchema);