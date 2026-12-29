import assert from 'node:assert/strict';

function validateRows(rows) {
  const issues = [];
  const seen = new Set();

  for (const { id, sku, quantity } of rows) {
    const key = sku.trim();
    if (!key || seen.has(key)) {
      issues.push({ id, column: 'sku', message: 'Enter a unique item code.' });
    }
    seen.add(key);
    if (!Number.isInteger(quantity) || quantity < 0) {
      issues.push({ id, column: 'quantity', message: 'Enter a nonnegative whole number.' });
    }
  }

  return issues;
}

const row = { id: 'row-1', sku: 'PENCIL', quantity: 0 };
assert.deepEqual(validateRows([row]), []);
assert.deepEqual(
  validateRows([row, { id: 'row-2', sku: ' PENCIL ', quantity: '2' }]),
  [
    { id: 'row-2', column: 'sku', message: 'Enter a unique item code.' },
    { id: 'row-2', column: 'quantity', message: 'Enter a nonnegative whole number.' },
  ],
);
console.log('Row validation example passed.');
