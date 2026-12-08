export class TimeoutError extends Error {
  constructor(label, ms) {
    super(`${label} timed out after ${ms}ms`);
    this.name = "TimeoutError";
  }
}

/**
 * Races `promise` against a timer.
 *
 * @param {Promise<T>} promise  the pending operation (e.g. a payment gateway call)
 * @param {number} ms           positive, finite timeout in milliseconds
 * @param {string} [label]      name used in the error message
 * @returns {Promise<T>}
 * @template T
 */
export function withTimeout(promise, ms, label = "operation") {
  if (ms <= 0 || isNaN(ms) || typeof ms !== "number" || !isFinite(ms)) {
    throw new TypeError();
  }
  let timer;

  return new Promise((resolve, reject) => {
    timer = setTimeout(() => reject(new TimeoutError(label, ms)), ms);
    promise.then(resolve, reject);
  }).finally(() => clearTimeout(timer));
}
