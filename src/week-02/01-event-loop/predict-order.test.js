import { describe, expect, it } from 'vitest';
import * as snippets from './snippets.js';
import * as predictions from './predictions.js';

describe('event loop: predict the log order', () => {
  for (const name of Object.keys(predictions)) {
    it(`${name} logs in the predicted order`, async () => {
      expect(predictions[name], `write your prediction for "${name}" first`).not.toHaveLength(0);
      expect(await snippets[name]()).toEqual(predictions[name]);
    });
  }
});
