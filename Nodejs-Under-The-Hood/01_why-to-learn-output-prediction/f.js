const fs = require("node:fs");

async function run() {
  console.log("a");

  await Promise.resolve(); 
  console.log("b");

  await Promise.resolve(); 
  console.log("c");
}

fs.readFile(__filename, () => {
  run();

  Promise.resolve() 
    .then(() => console.log("d"))
    .then(() => console.log("e"));

  setTimeout(() => {
    console.log("f");
  }, 0);

  console.log("g");
});

console.log("h");