import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  assignee: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  assigner: { type: mongoose.Types.ObjectId, ref: "User" },
  status: { 
    type: String, 
    enum: ["todo", "inprogress", "done"], 
    default: "todo" 
  },
  priority: { type: String, enum: ["Low", "Medium", "High", "Urgent"], default: "Medium" },
  dueDate: { type: Date },
  rewardAmount: { type: Number, default: 50 },
  completedAt: { type: Date }
}, { timestamps: true });

export default mongoose.model("Task", taskSchema);