import assert from 'node:assert/strict';import {parseDec} from '../src/utils/money.ts';import {line} from '../src/utils/stats.ts';
assert.equal(parseDec('12,90'),1290);assert.equal(parseDec('1.234,56'),123456);assert.equal(parseDec('0.1'),10);assert.equal(parseDec('1.000'),100000);assert.equal(parseDec('-1'),null);assert.equal(parseDec('abc'),null);assert.equal(parseDec('1,234'),null);
assert.equal(line({price:1999,q:1500} as never),2999);console.log('cálculos OK');
