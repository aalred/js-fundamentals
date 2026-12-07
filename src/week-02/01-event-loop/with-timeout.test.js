import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { TimeoutError, withTimeout } from './with-timeout.js';

const resolveAfter = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));
const rejectAfter = (ms, error) => new Promise((_, reject) => setTimeout(() => reject(error), ms));

describe('withTimeout', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('resolves with the original value when the promise settles in time', async () => {
    const result = withTimeout(resolveAfter(100, { status: 'approved' }), 500, 'charge');
    await vi.advanceTimersByTimeAsync(100);
    await expect(result).resolves.toEqual({ status: 'approved' });
  });

  it('rejects with the original error when the promise rejects in time', async () => {
    const declined = new Error('card declined');
    const result = withTimeout(rejectAfter(100, declined), 500, 'charge');
    const assertion = expect(result).rejects.toBe(declined);
    await vi.advanceTimersByTimeAsync(100);
    await assertion;
  });

  it('rejects with a TimeoutError when the promise is too slow', async () => {
    const result = withTimeout(resolveAfter(1000, 'late'), 500, 'charge');
    const assertion = expect(result).rejects.toThrow(TimeoutError);
    await vi.advanceTimersByTimeAsync(500);
    await assertion;
    await expect(result).rejects.toThrow('charge timed out after 500ms');
  });

  it('does not reject one millisecond before the deadline', async () => {
    let settled = false;
    withTimeout(resolveAfter(1000, 'late'), 500).then(
      () => (settled = true),
      () => (settled = true),
    );
    await vi.advanceTimersByTimeAsync(499);
    expect(settled).toBe(false);
    await vi.advanceTimersByTimeAsync(1);
    expect(settled).toBe(true);
  });

  it('clears its timer once the promise settles (no leaked timers)', async () => {
    const result = withTimeout(Promise.resolve('fast'), 500);
    await expect(result).resolves.toBe('fast');
    expect(vi.getTimerCount()).toBe(0);
  });

  it('uses "operation" as the default label', async () => {
    const result = withTimeout(new Promise(() => {}), 50);
    const assertion = expect(result).rejects.toThrow('operation timed out after 50ms');
    await vi.advanceTimersByTimeAsync(50);
    await assertion;
  });

  it.each([0, -1, NaN, Infinity, '500', undefined])(
    'throws a TypeError synchronously for an invalid timeout: %s',
    (ms) => {
      expect(() => withTimeout(Promise.resolve(), ms)).toThrow(TypeError);
    },
  );
});
