async function first() {
  return Promise.resolve("a");
}

async function second() {
  return await Promise.resolve("b");
}

first().then((data) => console.log(data));

second().then((data) => console.log(data));

console.log("c");
