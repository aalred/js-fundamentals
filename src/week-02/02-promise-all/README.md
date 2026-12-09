# Week 2 · Exercise 2: Build your own `Promise.all`

## Context

The booking dashboard needs three things for a tenant: its profile, its services and today's bookings. Loading them one after another makes the page as slow as the sum of the three calls. `loadDashboard` loads them in parallel with `promiseAll`, which you will implement.

## Task

Implement `promiseAll(iterable)` in `promise-all.js` without using `Promise.all`, `Promise.allSettled`, `Promise.any` or `Promise.race`. `load-dashboard.js` is already written and must pass its tests once `promiseAll` works.

It must:

- Resolve with an array of results **in input order**, not completion order.
- Run everything in parallel.
- Reject with the **first** rejection as soon as it happens, and ignore later ones.
- Resolve `[]` for an empty iterable.
- Accept plain values and thenables, and treat them as resolved promises.
- Accept any iterable (`Set`, generators), not just arrays.
- **Return a rejected promise** with a `TypeError` for a non-iterable, never throw synchronously.

## Edge cases

Empty input, a promise that resolves to `undefined`, two rejections in a row, a `Set` as input, a thenable, `42` as input.

## Definition of done

- [ ] `npx vitest run src/week-02/02-promise-all` passes.
- [ ] Commits split by intent: one `feat:` for `promiseAll`, one `docs:` if you add notes.
- [ ] You can explain in 2 minutes: why `Promise.all` does not cancel the other promises when one fails, and what that means for a payment flow.
