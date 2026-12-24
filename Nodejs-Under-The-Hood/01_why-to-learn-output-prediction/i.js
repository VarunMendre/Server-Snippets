const fs = require("node:fs");

fs.readFile(__filename, () => {
  console.log("a");

  setTimeout(() => console.log("b"), 0);

  setImmediate(() => console.log("c"));

  Promise.resolve().then(() => console.log("d"));

  process.nextTick(() => console.log("e"));

  queueMicrotask(() => console.log("f"));

  console.log("g");
});

console.log("h");
