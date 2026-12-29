import assert from 'node:assert';
import type { Eva } from '../../src/Eva.js';
import EvaParser from '../../src/parser/EvaParser.js';

export const test = (eva: Eva, code: string, expected: unknown) => {
  const exp = EvaParser.parse(code);

  assert.strictEqual(eva.eval(exp), expected);
};
