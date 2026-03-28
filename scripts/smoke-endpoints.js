/**
 * Spins up the app on an ephemeral port, hits every route, then exits.
 * Run: node scripts/smoke-endpoints.js   (MongoDB must be reachable)
 */
const assert = require('assert');
const mongoose = require('mongoose');

const { connectDatabase } = require('../src/config/db');
const app = require('../src/app');

function listen(appInstance) {
  return new Promise((resolve, reject) => {
    const server = appInstance.listen(0, '127.0.0.1', () => resolve(server));
    server.on('error', reject);
  });
}

async function request(baseUrl, method, pathname, { body, headers = {} } = {}) {
  const opts = { method, headers: { ...headers } };
  if (body !== undefined) {
    opts.headers['Content-Type'] = 'application/json';
    opts.body = JSON.stringify(body);
  }
  const res = await fetch(`${baseUrl}${pathname}`, opts);
  let json = null;
  try {
    json = await res.json();
  } catch {
    /* empty body */
  }
  return { status: res.status, json };
}

async function main() {
  await connectDatabase();
  const server = await listen(app);
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;
  const email = `smoke${Date.now()}@test.local`;

  try {
    let r = await request(base, 'GET', '/health');
    assert.strictEqual(r.status, 200);
    assert.strictEqual(r.json.success, true);
    assert.strictEqual(r.json.data.ok, true);
    console.log('PASS  GET /health');

    r = await request(base, 'POST', '/api/auth/register', {
      body: { name: 'Smoke User', email, password: 'password123' },
    });
    assert.strictEqual(r.status, 201);
    assert.strictEqual(r.json.success, true);
    assert.ok(r.json.data.token);
    const { token } = r.json.data;
    console.log('PASS  POST /api/auth/register');

    r = await request(base, 'POST', '/api/auth/login', {
      body: { email, password: 'password123' },
    });
    assert.strictEqual(r.status, 200);
    assert.strictEqual(r.json.success, true);
    assert.ok(r.json.data.token);
    console.log('PASS  POST /api/auth/login');

    r = await request(base, 'GET', '/api/items');
    assert.strictEqual(r.status, 200);
    assert.strictEqual(r.json.success, true);
    assert.ok(Array.isArray(r.json.data.items));
    assert.strictEqual(typeof r.json.data.count, 'number');
    console.log('PASS  GET /api/items');

    r = await request(base, 'POST', '/api/items', {
      headers: { Authorization: `Bearer ${token}` },
      body: { name: 'Smoke item', price: 42, description: 'smoke test' },
    });
    assert.strictEqual(r.status, 201);
    assert.strictEqual(r.json.success, true);
    assert.ok(r.json.data._id);
    const itemId = r.json.data._id;
    console.log('PASS  POST /api/items');

    r = await request(base, 'PUT', `/api/items/${itemId}`, {
      headers: { Authorization: `Bearer ${token}` },
      body: { description: 'updated by smoke test' },
    });
    assert.strictEqual(r.status, 200);
    assert.strictEqual(r.json.success, true);
    assert.strictEqual(r.json.data.description, 'updated by smoke test');
    console.log('PASS  PUT /api/items/:id');

    r = await request(base, 'DELETE', `/api/items/${itemId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    assert.strictEqual(r.status, 200);
    assert.strictEqual(r.json.success, true);
    assert.strictEqual(r.json.data.message, 'Item deleted');
    console.log('PASS  DELETE /api/items/:id');

    r = await request(base, 'POST', '/api/items', { body: { name: 'no jwt' } });
    assert.strictEqual(r.status, 401);
    assert.strictEqual(r.json.success, false);
    console.log('PASS  POST /api/items without JWT → 401');

    r = await request(base, 'GET', '/api/route-does-not-exist');
    assert.strictEqual(r.status, 404);
    assert.strictEqual(r.json.success, false);
    console.log('PASS  GET unknown /api/* → 404');

    console.log('\nAll 9 endpoint checks passed.');
  } finally {
    await mongoose.connection.close();
    await new Promise((resolve) => server.close(resolve));
  }
}

main().catch((err) => {
  console.error('Smoke test failed:', err.message);
  process.exitCode = 1;
});
