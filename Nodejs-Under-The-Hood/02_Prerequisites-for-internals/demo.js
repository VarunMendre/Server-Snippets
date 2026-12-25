console.log("1");

Promise.resolve()
  .then(() => {
    console.log("2");
    Promise.resolve().then(() => console.log("3"));
  })
  .then(() => console.log("4"));

Promise.resolve().then(() => console.log("5"));
Promise.resolve().then(() => console.log("6"));

(async () => {
  console.log("7");
  await null;
  console.log("8");
  await Promise.resolve().then(() => console.log("9"));
  console.log("10");
})();

setTimeout(() => console.log("11"), 0);

queueMicrotask(() => console.log("12"));

console.log("13");


/* output: 
1
7
13
2
5
6
8
12
3
4
9
10
11
*/