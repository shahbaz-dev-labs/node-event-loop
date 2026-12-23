// async/await is built on promises.
// Code before `await` runs synchronously; code after it runs as a microtask.

async function getUser() {
  console.log("2. getUser start (before await)");
  await null;
  console.log("4. getUser end (after await, microtask)");
}

console.log("1. main start");
getUser();
console.log("3. main end");
