// process.nextTick: a Node-only queue that runs before promise callbacks here.

setTimeout(() => console.log("4. timeout"), 0);
Promise.resolve().then(() => console.log("3. promise"));
process.nextTick(() => console.log("2. nextTick"));
console.log("1. synchronous code");

// This order applies to CommonJS files like this one. At the top level of an
// ES module, promise callbacks run before nextTick.
