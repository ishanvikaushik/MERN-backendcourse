// server.js
const express = require("express");
const mongoose = require("mongoose");
const app = express();

// Middleware
app.use(express.json());

// Connect to MongoDB
mongoose
  .connect("mongodb://localhost:27017/mongodb_class")
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Employee Schema & Model
const employeeSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    age: { type : Number, required: true },
  salary: Number,
});

const Employee = mongoose.model("employees", employeeSchema);

// CREATE - Add new employee
app.post("/employees", async (req, res) => {
  try {
    const emp = new Employee(req.body);
    const savedEmp = await emp.save();
    res.status(201).json(savedEmp);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// READ - Get all employees
app.get("/employees", async (req, res) => {
  const employees = await Employee.find();
  res.json(employees);
});

// READ - Get one employee by ID
app.get("/employees/:id", async (req, res) => {
  try {
    const emp = await Employee.findById(req.params.id);
    if (!emp) return res.status(404).json({ message: "Employee not found" });
    res.json(emp);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// UPDATE - Update an employee
app.put("/employees/:id", async (req, res) => {
  try {
    const updatedEmp = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedEmp) return res.status(404).json({ message: "Employee not found" });
    res.json(updatedEmp);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE - Remove an employee
app.delete("/employees/:id", async (req, res) => {
  try {
    const deletedEmp = await Employee.findByIdAndDelete(req.params.id);
    if (!deletedEmp) return res.status(404).json({ message: "Employee not found" });
    res.json({ message: "Employee deleted", deletedEmp });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Start server
const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));