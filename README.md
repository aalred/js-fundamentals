# js-fundamentals

Hands-on exercises to master the JavaScript fundamentals that frameworks hide and that technical interviews ask about: the event loop, promises and async/await, closures and scope, references, `this`, and array methods.

Every exercise uses a real business scenario (bookings, payments, multi-tenant SaaS) and ships with automated tests.

## How to run it

Requirements: Node.js 22 or later (see `.nvmrc`).

```bash
npm install
npm test            # run every test once
npm run test:watch  # re-run tests on every change
```

Run a single exercise:

```bash
npx vitest run src/week-02/01-event-loop
```

## Exercises

| Week | Topic | Folder |
| ---- | ----- | ------ |
| 2 | Event loop: microtasks vs. macrotasks, timeouts | [`src/week-02/01-event-loop`](src/week-02/01-event-loop) |

## Technical decisions

- **Plain JavaScript (ES modules), no build step.** The goal is to study the language itself; TypeScript gets its own module later.
- **Vitest** as the test runner: native ES module support, fast watch mode and a Jest-compatible API, so the skills transfer to Jest projects.
- **Fake timers** (`vi.useFakeTimers`) to test time-based code deterministically, without real waits.
- **Predict before you run.** Event loop exercises require committing the prediction before running the tests, so the git history shows the reasoning, not a copy of the output.

## How to run the tests

```bash
npm test
```

Each exercise folder contains its own `*.test.js` files. An exercise is done when all its tests pass and it meets the "definition of done" in its README.
