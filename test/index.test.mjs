import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import * as mod from '../index.mjs';
const { createCspHeader } = mod;

test('edge-ts-csp-nonce-injector', () => {
  const c = createCspHeader(); assert.ok(c.header.includes(c.nonce));
});
