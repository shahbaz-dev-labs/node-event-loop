// Blocking: while the call stack is busy, the event loop cannot run callbacks.

const start = Date.now();

setTimeout(() => {
  console.log(`100ms timer fired after ${Date.now() - start}ms`);
}, 100);

console.log("Blocking for 1 second...");
while (Date.now() - start < 1000) {
  // Keep the stack busy on purpose.
}
console.log("Blocking finished");

// On a server, this would delay every connected user.
