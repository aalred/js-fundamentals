import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { promiseAll } from './promise-all.js';
import { loadDashboard } from './load-dashboard.js';

const resolveAfter = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));
const rejectAfter = (ms, error) => new Promise((_, reject) => setTimeout(() => reject(error), ms));

describe('promiseAll', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('keeps the input order, not the completion order', async () => {
    const result = promiseAll([resolveAfter(300, 'tenant'), resolveAfter(100, 'services'), resolveAfter(200, 'bookings')]);
    await vi.advanceTimersByTimeAsync(300);
    await expect(result).resolves.toEqual(['tenant', 'services', 'bookings']);
  });

  it('runs in parallel: total time is the slowest promise, not the sum', async () => {
    let done = false;
    promiseAll([resolveAfter(300, 1), resolveAfter(300, 2), resolveAfter(300, 3)]).then(() => (done = true));
    await vi.advanceTimersByTimeAsync(300);
    expect(done).toBe(true);
  });

  it('rejects with the first error as soon as it happens (fail fast)', async () => {
    const paymentDown = new Error('payments service down');
    let rejectedAt = null;
    const result = promiseAll([resolveAfter(1000, 'tenant'), rejectAfter(100, paymentDown)]);
    result.catch(() => (rejectedAt = Date.now()));
    const start = Date.now();
    const assertion = expect(result).rejects.toBe(paymentDown);
    await vi.advanceTimersByTimeAsync(1000);
    await assertion;
    expect(rejectedAt - start).toBe(100);
  });

  it('ignores later rejections once it already rejected', async () => {
    const first = new Error('first');
    const result = promiseAll([rejectAfter(100, first), rejectAfter(200, new Error('second'))]);
    const assertion = expect(result).rejects.toBe(first);
    await vi.advanceTimersByTimeAsync(200);
    await assertion;
  });

  it('resolves an empty array with an empty array', async () => {
    await expect(promiseAll([])).resolves.toEqual([]);
  });

  it('treats plain values as already resolved promises', async () => {
    await expect(promiseAll([1, Promise.resolve(2), 'three'])).resolves.toEqual([1, 2, 'three']);
  });

  it('accepts any iterable, not just arrays', async () => {
    await expect(promiseAll(new Set([Promise.resolve('a'), 'b']))).resolves.toEqual(['a', 'b']);
  });

  it('accepts thenables (objects with a then method)', async () => {
    const thenable = { then: (resolve) => resolve('from thenable') };
    await expect(promiseAll([thenable])).resolves.toEqual(['from thenable']);
  });

  it('returns a promise that rejects with a TypeError (does not throw) for a non-iterable', async () => {
    let result;
    expect(() => (result = promiseAll(42))).not.toThrow();
    await expect(result).rejects.toThrow(TypeError);
  });

  it('keeps holes as undefined when a promise resolves to undefined', async () => {
    await expect(promiseAll([Promise.resolve(undefined), 2])).resolves.toEqual([undefined, 2]);
  });

  it('does not use the built-in combinators', async () => {
    const spies = ['all', 'allSettled', 'any', 'race'].map((name) => vi.spyOn(Promise, name));
    await promiseAll([1, Promise.resolve(2)]);
    for (const spy of spies) expect(spy).not.toHaveBeenCalled();
  });
});

describe('loadDashboard', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('loads tenant, services and bookings in parallel', async () => {
    const api = {
      getTenant: vi.fn(() => resolveAfter(200, { id: 't1', name: 'Barbería Roma' })),
      getServices: vi.fn(() => resolveAfter(100, [{ id: 's1', name: 'Corte' }])),
      getTodayBookings: vi.fn(() => resolveAfter(150, [])),
    };
    const result = loadDashboard('t1', api);
    await vi.advanceTimersByTimeAsync(200);
    await expect(result).resolves.toEqual({
      tenant: { id: 't1', name: 'Barbería Roma' },
      services: [{ id: 's1', name: 'Corte' }],
      bookings: [],
    });
    expect(api.getTenant).toHaveBeenCalledWith('t1');
  });

  it('fails the whole dashboard if one source fails', async () => {
    const api = {
      getTenant: () => resolveAfter(200, {}),
      getServices: () => rejectAfter(50, new Error('services timeout')),
      getTodayBookings: () => resolveAfter(150, []),
    };
    const result = loadDashboard('t1', api);
    const assertion = expect(result).rejects.toThrow('services timeout');
    await vi.advanceTimersByTimeAsync(200);
    await assertion;
  });
});
