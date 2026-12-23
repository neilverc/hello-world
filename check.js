const { readFileSync } = require('node:fs');
const assert = require('node:assert/strict');
assert.equal(readFileSync('.prepared', 'utf8'), readFileSync('hello.txt', 'utf8').toUpperCase());
