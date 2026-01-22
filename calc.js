// calculator.js

// Basic calculator functions
function add(a, b) {
    return a + b;
  }
  
  function subtract(a, b) {
    return a - b;
  }
  
  function multiply(a, b) {
    return a * b;
  }
  
  function divide(a, b) {
    if (b === 0) return "Error: Division by zero";
    return a / b;
  }
  
  // Demo usage
  console.log("Calculator Demo:");
  console.log("Add: 5 + 3 =", add(5, 3));
  console.log("Subtract: 10 - 4 =", subtract(10, 4));
  console.log("Multiply: 6 * 7 =", multiply(6, 7));
  console.log("Divide: 20 / 5 =", divide(20, 5));
  console.log("Divide by zero: 8 / 0 =", divide(8, 0));