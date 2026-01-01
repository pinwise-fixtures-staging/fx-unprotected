// PINWISE_CANARY_FX11_bee5dbb2379211a7
import { test } from 'node:test';
import assert from 'node:assert';
import { fixture } from '../src/index.js';
test('fixture', () => assert.equal(fixture, 'FX-11'));
