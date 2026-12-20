const test = require('node:test');
const assert = require('node:assert/strict');
const app = require('../app');

test('GET /health retorna status 200 e payload esperado', async () => {
  const server = app.listen(0);
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/health`);
    const body = await res.json();

    assert.equal(res.status, 200);
    assert.equal(body.status, 'ok');
  } finally {
    server.close();
  }
});