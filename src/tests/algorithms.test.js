/* Dependency-free regression tests. Run with: node tests/algorithms.test.js */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..', 'js', 'algorithms');
const context = { TextEncoder, TextDecoder, console };
vm.createContext(context);
['AlgorithmInterface.js', 'Base32A.js', 'URLA.js'].forEach((file) => {
    vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context, { filename: file });
});
const values = vm.runInContext('({ Base32A, URLA, URLALLA })', context);

const base32Vectors = [
    ['', ''], ['f', 'MY======'], ['fo', 'MZXQ===='], ['foo', 'MZXW6==='],
    ['foob', 'MZXW6YQ='], ['fooba', 'MZXW6YTB'], ['foobar', 'MZXW6YTBOI======']
];
for (const [plain, encoded] of base32Vectors) {
    assert.equal(values.Base32A.encode(plain), encoded);
    assert.equal(values.Base32A.decode(encoded), plain);
}
for (const plain of ['你好，世界', '😀 Web Encoder']) {
    assert.equal(values.Base32A.decode(values.Base32A.encode(plain)), plain);
}
assert.throws(() => values.Base32A.decode('INVALID!'));
assert.equal(values.URLALLA.encode('A😀'), '%41%F0%9F%98%80');
assert.equal(values.URLALLA.decode('%41%F0%9F%98%80'), 'A😀');
assert.throws(() => values.URLA.decode('%ZZ'));
console.log('Algorithm regression tests passed.');
