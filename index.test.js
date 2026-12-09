const test = require('node:test');
const assert = require('node:assert');
const server = require('./index');

test('Server instance is created properly', () => {
  assert.strictEqual(typeof server.listen, 'function');
});
