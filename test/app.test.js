
const { test } = require('node:test');
const assert = require('node:assert');

const { getMessage } = require('../src/index');

test('Application returns the correct message', () => {
    assert.strictEqual(
        getMessage(),
        'Hello from AWS CI/CD Pipeline!'
    );
});
