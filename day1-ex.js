// EXERCISE 1: Create variables for your profile
// Your name, age, city, profession
// Print them all using console.log

// EXERCISE 2: Temperature conversion
// Celsius to Fahrenheit: (C × 9/5) + 32
// Convert 25°C to Fahrenheit
let celsius = 25;
let fahrenheit = (celsius * 9/5) + 32;
console.log(celsius + "°C is " + fahrenheit + "°F");

// EXERCISE 3: Rectangle area
// Length = 10, Width = 5
// Calculate area and perimeter
let length = 10;
let width = 5;
let area = length * width;
let perimeter = 2 * (length + width);
console.log("Area: " + area);
console.log("Perimeter: " + perimeter);

// EXERCISE 4: Check if number is even or odd
let num = 7;
if (num % 2 === 0) {
  console.log(num + " is even");
} else {
  console.log(num + " is odd");
}

// EXERCISE 5: Compare two numbers
let a = 15;
let b = 10;
if (a > b) {
  console.log(a + " is greater than " + b);
} else if (a < b) {
  console.log(a + " is less than " + b);
} else {
  console.log(a + " equals " + b);
}

// EXERCISE 6: String concatenation
let firstName = "Jeeva";
let lastName = "Dharshini";
let email = firstName.toLowerCase() + "." + lastName.toLowerCase() + "@gmail.com";
console.log(email);

// EXERCISE 7: Simple math
let salary = 50000;
let bonus = salary * 0.1;  // 10% bonus
let totalSalary = salary + bonus;
console.log("Total Salary: " + totalSalary);

// EXERCISE 8: Logical operators
let isBackendDeveloper = true;
let knowsNode = true;
let readyForJob = isBackendDeveloper && knowsNode;
console.log("Ready for job: " + readyForJob);

// EXERCISE 9: String length
let message = "Backend Development is awesome";
console.log(message.length);

// EXERCISE 10: Age in days (approximate)
let ageYears = 25;
let ageDays = ageYears * 365;
console.log("Age in days: " + ageDays);