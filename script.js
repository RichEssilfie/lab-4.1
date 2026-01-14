// Task 1
function formatFullName(Richard, Essilfie)
 {
  if (!firstName || !lastName) {
    return "Invalid name input.";
  }

  
  let formattedFirst =
    firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();

  let formattedLast =
    lastName.charAt(0).toUpperCase() + lastName.slice(1).toLowerCase();

  
  return formattedLast + ", " + formattedFirst;
}

// Test
console.log(formatFullName("Richard", "Essilfie"));   
console.log(formatFullName("", "kojo"));    // Invalid name input.


//Task 2

function calculateTotalCost(price, quantity, taxRate) {
  // Check if inputs are valid numbers
  if (isNaN(price) || isNaN(quantity) || isNaN(taxRate)) {
    return "Invalid input.";
  }

  let totalCost = (price * quantity) * (1 + taxRate);
  return totalCost;
}

// Test
console.log(calculateTotalCost(10, 3, 0.1));   // 33
console.log(calculateTotalCost("a", 3, 0.1)); // Invalid input.

// Task 3
function checkEligibility(age, isEmployed) {
  if (age > 18 && isEmployed === true) {
    return "You are eligible.";
  } 
  else if (age > 18 && isEmployed === false) {
    return "You are conditionally eligible.";
  } 
  else {
    return "You are not eligible.";
  }
}

// Test
console.log(checkEligibility(25, true));   // You are eligible.
console.log(checkEligibility(25, false));  // You are conditionally eligible.
console.log(checkEligibility(16, true));   // You are not eligible.

//Task 4
function calculateTotalCost(price, quantity, taxRate, discount = 0) {
  // Check if inputs are valid numbers
  if (isNaN(price) || isNaN(quantity) || isNaN(taxRate) || isNaN(discount)) {
    return "Invalid input.";
  }

  let subtotal = (price * quantity) - discount;

  let totalCost = subtotal * (1 + taxRate);

  return totalCost;
}

// Test
console.log(calculateTotalCost(10, 3, 0.1));        // 33
console.log(calculateTotalCost(10, 3, 0.1, 5));     // 27.5


