// libuv: the C library that gives Node its event loop and thread pool.
// The pool has 4 threads by default, so the fifth job has to wait.

const crypto = require("node:crypto");

const start = Date.now();

for (let i = 1; i <= 5; i++) {
  crypto.pbkdf2("password", "salt", 1_000_000, 64, "sha512", (err) => {
    if (err) throw err;
    console.log(`Job ${i} finished after ${Date.now() - start}ms`);
  });
}

console.log("Main thread is free");

// Compare with a pool of 5 threads:
//   UV_THREADPOOL_SIZE=5 node 8-libuv.js
