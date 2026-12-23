// Microtask queue: promise callbacks wait here.
// All microtasks finish before the next task (such as setTimeout) runs.

console.log("1. start");

setTimeout(() => console.log("5. timeout (task)"), 0);

Promise.resolve()
  .then(() => console.log("3. promise 1 (microtask)"))
  .then(() => console.log("4. promise 2 (microtask)"));

console.log("2. end");
