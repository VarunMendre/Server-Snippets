console.log("a");

setTimeout(() => console.log("b"), 0);

Promise.resolve()
  .then(() => console.log("c"))
  .then(() => console.log("d"))

Promise.resolve().then(() => console.log("e"));

console.log("f");

