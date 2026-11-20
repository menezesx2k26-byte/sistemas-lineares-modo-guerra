const assert = require('node:assert/strict');
const { determinant, inverseMatrix, normalizeMessage, transform } = require('./script');

const key = [[3, 3], [2, 5]];
const inverse = inverseMatrix(key);

assert.equal(determinant(key), 9);
assert.deepEqual(inverse, [[15, 17], [20, 9]]);
assert.equal(normalizeMessage('Olá, Hill!'), 'OLAHILLX');

const encrypted = transform('HELP', key);
assert.equal(encrypted.output, 'HIAT');
assert.equal(transform(encrypted.output, inverse).output, 'HELP');
assert.equal(inverseMatrix([[2, 4], [2, 4]]), null);

console.log('✓ Hill Cipher Lab: 6 verificações passaram');
