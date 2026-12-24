setImmediate(() => {
  console.log("a");

  Promise.resolve().then(() => console.log("b"));

  process.nextTick(() => console.log("c"));

  setImmediate(() => console.log("d"));
});

setImmediate(() => console.log("e"));

console.log("f");
