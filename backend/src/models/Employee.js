const employeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["secretary", "employee", "ceo"], default: "employee" }
});

export default mongoose.model("Employee", employeeSchema, "employees");