// Call stack: JavaScript runs one function at a time.
// A call pushes a function onto the stack; returning pops it off.

function processOrder() {
  console.log("2. processOrder start");
  validateOrder(); // processOrder is paused until this returns
  console.log("4. processOrder end");
}

function validateOrder() {
  console.log("3. validateOrder (stack: main -> processOrder -> validateOrder)");
}

console.log("1. main start");
processOrder();
console.log("5. main end");

// The stack has a size limit, which endless recursion exceeds.
function recurseForever() {
  recurseForever();
}

try {
  recurseForever();
} catch (err) {
  console.log("6. Stack overflow:", err.message);
}
