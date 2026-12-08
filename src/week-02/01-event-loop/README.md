# Week 2 · Exercise 1: Event loop

## Part A: Predict the log order (`snippets.js` → `predictions.js`)

`snippets.js` contains four snippets from a booking and payments backend. For each one, write in `predictions.js` the exact order in which the strings are pushed to `log`.

Rules:

1. Do not run the code or the tests until your four predictions are written.
2. Commit `predictions.js` first (`test: add event loop predictions`). Then run the tests.
3. For every prediction you got wrong, add a comment in `predictions.js` explaining **why** the real order is different. Do not just paste the right answer.

Edge cases covered: `queueMicrotask` vs. `Promise.then`, chained `.then`, a microtask scheduled inside a timer, the synchronous part of an `async` function, and the synchronous Promise executor.

## Part B: `withTimeout(promise, ms, label)` (`with-timeout.js`)

A payment gateway sometimes takes 30 seconds to answer. Your checkout endpoint cannot wait that long: if the gateway has not answered in `ms` milliseconds, the call must fail with a `TimeoutError` so the client can show a message and a background job can retry.

Implement `withTimeout` so that it:

- Resolves with the original value if `promise` resolves before `ms`.
- Rejects with the **original** error if `promise` rejects before `ms`.
- Rejects with `TimeoutError` and the message `"<label> timed out after <ms>ms"` if `ms` passes first. `label` defaults to `"operation"`.
- Clears its timer once the race is decided (no leaked timers).
- Throws a `TypeError` **synchronously** if `ms` is not a positive, finite number.

Edge cases: a promise that never settles, a promise that settles after the timeout, `ms` equal to `0`, `NaN`, `Infinity` or a string.

## Definition of done

- [ x ] `npm test` passes for this folder.
- [ x ] Every wrong prediction has a comment explaining the reason.
- [ x ] You can explain out loud, in 2 minutes, why `withTimeout` needs to clear its timer and what would happen in a server if it did not.
