Promise.resolve().then(() => {
  console.log("a");

  process.nextTick(() => console.log("b"));
});

process.nextTick(() => console.log("c"));

queueMicrotask(() => console.log("d"));
console.log("e");
