// Event loop phases (simplified):
// timers (setTimeout) -> poll (I/O) -> check (setImmediate) -> timers again

const fs = require("node:fs");

fs.readFile(__filename, (err) => {
  if (err) throw err;
  console.log("1. file read (poll phase)");

  setTimeout(() => console.log("4. setTimeout (next timers phase)"), 0);
  setImmediate(() => console.log("3. setImmediate (check phase)"));
  Promise.resolve().then(() => console.log("2. promise (microtask, before the next phase)"));
});

// Check follows poll, so setImmediate always wins inside an I/O callback.
// Outside one, the order of setImmediate and setTimeout(0) is not guaranteed.
