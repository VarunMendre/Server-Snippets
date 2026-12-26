# What Exactly Is Node.js? 🤔

We already know that Node.js is a JavaScript runtime environment that allows us to execute JavaScript outside the browser.

But what does that actually mean?

**What exactly is a runtime environment, and why do we need one?**

## What Is a Runtime?

The term **runtime** can refer to two things:

- The time during which a program is executing.
- The software infrastructure responsible for executing and supporting a program.

When we call Node.js a JavaScript runtime, we are referring to the second meaning.

## What Is a Runtime Environment?

A runtime environment is the software environment that provides everything a program needs to execute and interact with its surroundings.

A JavaScript runtime provides:

- A JavaScript engine to execute the code.
- Memory allocation and management.
- APIs to interact with the outside world.
- Mechanisms to perform asynchronous operations.
- Infrastructure to schedule and execute callbacks.

## Why Is a JavaScript Engine Alone Not Enough?

A JavaScript engine understands and executes JavaScript, but many capabilities we use are not part of the JavaScript language itself.

For example:

- `setTimeout()`
- `setInterval()`
- `console.log()`
- `fetch()`

These APIs are provided by the runtime environment, not defined by the JavaScript language specification (ECMAScript).

Similarly, the browser provides DOM APIs, while Node.js provides file system, networking and operating system APIs.

Both can use the same JavaScript engine while providing different capabilities.

## What Exactly Is Node.js as Software?

Node.js is a software program that brings together a JavaScript engine, native libraries, built-in JavaScript modules, and other infrastructure into a single runtime environment.

When we execute:

```bash
node app.js
```

- The operating system starts a Node.js process.
- Node.js initializes its runtime environment.
- V8 executes our JavaScript code.
- Other components provide the additional capabilities required by our application.

Our JavaScript code runs within this environment.

## Other JavaScript Runtimes

| Runtime | JavaScript Engine |
|---|---|
| Node.js | V8 |
| Deno | V8 |
| Bun | JavaScriptCore |
| Chrome | V8 |
| Firefox | SpiderMonkey |
| Safari | JavaScriptCore |

A JavaScript engine is a component of a JavaScript runtime, not the entire runtime itself.

## 💡 What's Inside Node.js?

Now that we understand what a runtime environment is, the next question is:

**What are the individual components that make up the Node.js runtime, and how do they work together?**

To understand that, we need to explore the internal architecture of Node.js.