async function first() {
  console.log("a");
  await second();
  console.log("b");
}

async function second() {
  console.log("c");
  await Promise.resolve();
  console.log("d");
}

first();

Promise.resolve().then(() => console.log("e"));

setTimeout(() => console.log("f"), 0);

console.log("g");