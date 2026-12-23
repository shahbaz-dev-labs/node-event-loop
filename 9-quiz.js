// Quiz: predict the output before running. The answer is in README.md.

console.log("A");

setTimeout(() => {
  console.log("B");
  Promise.resolve().then(() => console.log("C"));
}, 0);

setTimeout(() => console.log("D"), 0);

(async () => {
  console.log("E");
  await null;
  console.log("F");
})();

process.nextTick(() => console.log("G"));

console.log("H");
