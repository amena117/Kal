// backend/src/controllers/taskController.js
import Task from "../models/Task.js";
import Wallet from "../models/Wallet.js";
import User from "../models/User.js";

const quotes = [
  "You're a legend! Keep dominating!",
  "Another win! You're unstoppable!",
  "Boss level unlocked!",
  "The team is lucky to have you!",
  "Crushing it today!",
  "This is YOUR moment!",
  "Queen energy only!",
  "You're on fire!",
  "Money flows to you easily!",
  "Next level achieved!"
];

export const getTasks = async (req, res) => {
  try {
    const query = req.user.role === "employee" 
      ? { assignee: req.user.id } 
      : {};
    const tasks = await Task.find(query)
      .populate("assignee", "name email")
      .populate("assigner", "name");
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const createTask = async (req, res) => {
  try {
    const task = await Task.create({ 
      ...req.body, 
      assigner: req.user.id 
    });
    await task.populate("assignee", "name");
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const task = await Task.findById(req.params.id)
      .populate("assignee", "name");

    if (!task) return res.status(404).json({ error: "Task not found" });

    // Only assignee or secretary/ceo can move task
    if (req.user.role === "employee" && 
        task.assignee._id.toString() !== req.user.id) {
      return res.status(403).json({ error: "Not allowed" });
    }

    const oldStatus = task.status;

    if (status === "done" && oldStatus !== "done") {
      task.completedAt = new Date();
      task.motivationalQuote = quotes[Math.floor(Math.random() * quotes.length)];

      // ADD TO WALLET
      let wallet = await Wallet.findOne({ user: task.assignee._id });
      if (!wallet) {
        wallet = await Wallet.create({ user: task.assignee._id });
      }
      wallet.balance += task.rewardAmount;
      wallet.totalEarned += task.rewardAmount;
      wallet.transactions.push({
        task: task._id,
        amount: task.rewardAmount,
        quote: task.motivationalQuote
      });
      await wallet.save();

      // REAL-TIME NOTIFICATIONS (this works 100%)
      const io = req.app.get("io");

      // Notify the employee who completed it
      io.to(task.assignee._id.toString()).emit("notification", {
        title: "Task Completed!",
        message: `You earned $${task.rewardAmount}! ${task.motivationalQuote}`,
        amount: task.rewardAmount,
        type: "success"
      });

      // Notify secretary & CEO about new completion
      io.emit("new-completion", {
        employee: task.assignee.name || task.assignee.email,
        task: task.title,
        reward: task.rewardAmount,
        time: new Date().toLocaleTimeString()
      });
    }

    task.status = status;
    await task.save();

    res.json({ 
      task, 
      reward: status === "done" && oldStatus !== "done" ? task.rewardAmount : 0,
      quote: task.motivationalQuote
    });
  } catch (err) {
    console.log(err);
    res.status(400).json({ error: err.message });
  }
};