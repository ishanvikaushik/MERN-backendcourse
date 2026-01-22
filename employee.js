// server.js
const express = require("express");
const mongoose = require("mongoose");//mql,aggregate we can do using this module being imported
const app = express();

// Middleware
app.use(express.json());

// Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/mongodb_course")//mongodb driver is used to connect to mongodb database running on localhost at port 27017 and database name is mongodb_course
  .then(() => {
    console.log("✅ Connected to MongoDB");
    app.listen(3001, () =>
      console.log("🚀 Server running on http://localhost:3001")
    );
  })
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Employee Schema & Model
const employeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  designation: String,
  salary: Number,
},{timestamp: true},{strict: false});//strict =false means we can add more fields later and it will save making it flexible. if strict is true then we cant update the schema
//Schema has 3 parameters here: first the schema, then timestamp then strict parameter
const Employee = mongoose.model("Employee", employeeSchema);

// CREATE - Add new employee
app.post("/employees", async (req, res) => {//req is the input and res is the output
  try {
    const emp = new Employee(req.body);
    const savedEmp = await emp.save();
    res.status(201).json(savedEmp);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// READ - Get all employees
app.get("/employees", async (req, res) => {//through this api we are able to connect to employee collection in mongodb and get all details
  console.log("GET /employees called");
  try {
    const employees = await Employee.find();
    console.log("Found employees:", employees);
    res.json(employees);
  } catch (err) {
    console.error("Error fetching employees:", err);
    res.status(500).json({ error: err.message });
  }
});
// READ - Get one employee by ID
app.get("/employees/:id", async (req, res) => {
  try {
    const emp = await Employee.find({'name':req.params.id});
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
//check how to test all 4 APIs on postman