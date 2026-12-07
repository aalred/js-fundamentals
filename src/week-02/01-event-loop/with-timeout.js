export class TimeoutError extends Error {
  constructor(label, ms) {
    super(`${label} timed out after ${ms}ms`);
    this.name = 'TimeoutError';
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
export function withTimeout(promise, ms, label = 'operation') {
  throw new Error('Not implemented');
}
