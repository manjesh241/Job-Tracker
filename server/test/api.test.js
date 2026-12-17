// These tests cover requests that are rejected before reaching the database.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import app from '../src/app.js';

let server, base;
before(() => new Promise((done) => {
  server = app.listen(0, () => { base = `http://localhost:${server.address().port}`; done(); });
}));
after(() => server.close());

const send = (method, path, body) =>
  fetch(base + path, { method, headers: { 'Content-Type': 'application/json' }, body });

test('rejects a missing company and role', async () => {
  const res = await send('POST', '/api/applications', '{}');
  assert.equal(res.status, 400);
  assert.match((await res.json()).message, /Company is required/);
});

test('rejects an unknown status', async () => {
  const res = await send('POST', '/api/applications', '{"company":"A","role":"B","status":"X"}');
  assert.equal(res.status, 400);
});

test('rejects malformed JSON', async () => {
  assert.equal((await send('POST', '/api/applications', '{bad')).status, 400);
});

test('rejects an invalid id on update and delete', async () => {
  assert.equal((await send('PUT', '/api/applications/123', '{}')).status, 400);
  assert.equal((await send('DELETE', '/api/applications/123')).status, 400);
});

test('returns 404 for an unknown route', async () => {
  assert.equal((await send('GET', '/nope')).status, 404);
});
