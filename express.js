// server.js

const express = require("express");//require is the module import statement in nodejs to import express dependency
const app = express();

// Middleware to parse JSON
app.use(express.json());

// Basic route
app.get("/", (req, res) => {//anonymous arrow function where req,res are parameters
  res.send("Hello Shanmukh, Express Server!"); //send method sends response to client
});// get method defines a route for GET requests to the root URL "/" whihc is homepage

// Example POST route
app.post("/api/data", (req, res) => {
  const data = req.body;
  res.json({ message: "Data received", data });
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});