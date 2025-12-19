// seedUser.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcrypt";

// Load environment variables (like MONGO_URI)
dotenv.config();

// 🔑 Define the schema EXACTLY as in your real model
// 🚨 CRITICAL: Use the SAME collection name your app uses!
// If your employees are stored in a collection called "employees", keep this.
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["secretary", "employee", "ceo"], default: "employee" }
});

// 👇 "employees" = your MongoDB collection name
// Check your real model file to confirm! (e.g., Employee.js → collection: 'employees')
const User = mongoose.model("User", userSchema, "employees");

async function seedTestUser() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // Hash the password
    const hashedPassword = await bcrypt.hash("secret123", 10);

    // Create the test user
    const user = await User.create({
      name: "Test Secretary",
      email: "secretary@test.com",
      password: hashedPassword,
      role: "secretary"
    });

    console.log("🎉 Test user created!");
    console.log("📧 Email: secretary@test.com");
    console.log("🔑 Password: secret123");
    console.log("👤 Role: secretary");
  } catch (error) {
    console.error("❌ Error:", error.message);
  } finally {
    await mongoose.disconnect();
    console.log("🔌 Disconnected from MongoDB");
  }
}

// Run the function
seedTestUser();