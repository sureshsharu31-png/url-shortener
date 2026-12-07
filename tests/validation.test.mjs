import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isAdmin } from '../lib/auth.ts';
import { parseUrl, slugError } from '../lib/validation.ts';

test('accepts http and https URLs', () => {
  assert.equal(parseUrl('https://example.com/a'), 'https://example.com/a');
  assert.equal(parseUrl('  http://example.com '), 'http://example.com/');
});

test('rejects other schemes, junk and very long input', () => {
  for (const bad of ['javascript:alert(1)', 'ftp://x.com', 'hello', '', null]) {
    assert.equal(parseUrl(bad), null);
  }
  assert.equal(parseUrl('https://example.com/' + 'a'.repeat(3000)), null);
});

test('checks custom slugs', () => {
  assert.equal(slugError('my-link_1'), null);
  for (const bad of ['ab', 'has space', 'a/b', 'Dashboard', 'x'.repeat(33)]) {
    assert.notEqual(slugError(bad), null);
  }
});

test('admin check fails closed and needs the right password', () => {
  const header = (p) => 'Basic ' + btoa(`admin:${p}`);
  delete process.env.ADMIN_PASSWORD;
  assert.equal(isAdmin(header('')), false);
  process.env.ADMIN_PASSWORD = 'test-only';
  assert.equal(isAdmin(header('test-only')), true);
  assert.equal(isAdmin(header('wrong-one')), false);
  assert.equal(isAdmin(null), false);
});
