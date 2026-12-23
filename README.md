# Node.js Event Loop

Small, runnable examples showing how Node.js decides what runs next: the call stack, task queue, microtask queue and libuv.

## Overview

JavaScript has a single call stack, so it does one thing at a time. The event loop picks the next callback whenever the stack is empty.

| Part | Role |
|---|---|
| Call stack | The code running right now |
| Microtask queue | Promise callbacks and code after `await` |
| Task queue | `setTimeout` and I/O callbacks |
| libuv | Handles timers, files, network and crypto outside JavaScript |
| Event loop | Moves callbacks onto the stack when it is empty |

## Execution order

1. Synchronous code
2. `process.nextTick` callbacks
3. All microtasks
4. One task, such as a `setTimeout` callback
5. Repeat from step 2

"Task queue" is a simplification. In Node, each phase (timers, poll, check) has its own queue.

## Usage

Requires Node.js 22 or newer. There are no dependencies.

```bash
node 1-call-stack.js
```

| File | Topic |
|---|---|
| `1-call-stack.js` | How functions enter and leave the stack |
| `2-task-queue.js` | Why `setTimeout(0)` is not immediate |
| `3-microtask-queue.js` | Why promises run before timers |
| `4-next-tick.js` | `process.nextTick` priority |
| `5-async-await.js` | What happens around `await` |
| `6-blocking.js` | How blocking code delays everything |
| `7-phases.js` | `setImmediate` compared with `setTimeout` |
| `8-libuv.js` | The libuv thread pool |
| `9-quiz.js` | Predict the output |

## Thread pool and network

- The thread pool handles file system work, `dns.lookup`, and some crypto and zlib operations.
- Network sockets use the operating system's own async support instead, so one thread can serve many connections.

## Quiz answer

<details>
<summary>Show answer</summary>

`A E H G F B C D`

- `A E H`: synchronous code, including the part before `await`
- `G`: `process.nextTick`
- `F`: microtask after `await`
- `B`: first timeout
- `C`: microtask, so it runs before the next task
- `D`: second timeout

</details>
