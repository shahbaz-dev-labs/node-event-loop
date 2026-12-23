// Task queue: a setTimeout callback waits in a queue.
// The event loop runs it only once the call stack is empty.

console.log("1. start");

setTimeout(() => {
  console.log("3. timeout (0ms delay, still runs last)");
}, 0);

console.log("2. end");

// A 0ms delay means "as soon as the stack is empty", not "immediately".
