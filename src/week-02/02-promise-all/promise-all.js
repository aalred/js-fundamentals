/**
 * Your own implementation of Promise.all.
 *
 * Rules: do not use Promise.all, Promise.allSettled, Promise.any or Promise.race.
 * You may use `new Promise` and `Promise.resolve`.
 *
 * @param {Iterable<T | PromiseLike<T>>} iterable
 * @returns {Promise<T[]>}
 * @template T
 */
export function promiseAll(iterable) {
  return new Promise((resolve, reject) => {
    let total = 0;
    let counted = 0;
    let result = [];
    for (const item of iterable) {
      const index = total++;
      Promise.resolve(item).then((value) => {
        result[index] = value;
        counted++;
        if (total === counted) {
          resolve(result);
        }
      }, reject);
    }
    if (total === 0) {
      resolve([]);
    }
  });
}
