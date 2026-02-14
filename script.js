// ==========================
// JavaScript Logic Challenge: 
// 

//  Description:
//  This is meant to work on the syntax in JavaScript and everything we have learned so far! 
//  DO NOT BE SCARED!, this is meant to be a bit challenging. Work with your teammates to finish
//  the activity, but also, we are here to help you! Ask us any questions you have :)
// ==========================

// Welcome user
let userName = prompt("Enter your name:");
alert("Welcome " + userName + "!");

// ==========================
// TODO #1
// Create a function getValidNumber(message)
// - Ask the user for a number using the message
// - Convert it to a Number
// - If the input is NOT a number, alert "Invalid input"
// - Return the number
// ==========================
function getValidNumber(message) {
  // Your code here
}


// ==========================
// TODO #2
// Create a function classifyNumber(num)
// - If number > 0 → "Positive"
// - If number < 0 → "Negative"
// - If number === 0 → "Zero"
// Return the result
// ==========================
function classifyNumber(num) {
  // Your code here
}


// ==========================
// TODO #3
// Create a function calculate(num1, num2, operator)
// - If operator is "+", "-", "*", "/"
// - Perform the correct operation
// - If dividing by 0 → return "Cannot divide by zero"
// - If invalid operator → return "Invalid operator"
// ==========================
function calculate(num1, num2, operator) {
  // Your code here
}


// ==========================
// DO NOT MODIFY BELOW
// ==========================

// Get number from user
let number = getValidNumber("Enter a number:");
let classification = classifyNumber(number);
alert("Your number is: " + classification);

// Calculator section
let first = getValidNumber("Enter first number:");
let second = getValidNumber("Enter second number:");
let op = prompt("Enter operator (+, -, *, /):");

let result = calculate(first, second, op);
alert("Result: " + result);
