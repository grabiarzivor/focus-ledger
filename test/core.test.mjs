import test from 'node:test';
import assert from 'node:assert/strict';
import { makeTask, remainingSeconds, formatTime, taskSummary } from '../core.mjs';

test('task titles are normalized', () => {
  assert.deepEqual(makeTask('  Read   notes  ', 'a'), { id: 'a', title: 'Read notes', done: false });
});
test('empty and overlong titles are rejected', () => {
  assert.throws(() => makeTask('  ', 'a'), RangeError);
  assert.throws(() => makeTask('x'.repeat(121), 'a'), RangeError);
});
test('remaining time rounds up and never goes negative', () => {
  assert.equal(remainingSeconds(2001, 1000), 2);
  assert.equal(remainingSeconds(1000, 2000), 0);
  assert.throws(() => remainingSeconds(NaN, 0), TypeError);
});
test('clock formatting handles minute boundaries', () => {
  assert.equal(formatTime(0), '00:00');
  assert.equal(formatTime(1500), '25:00');
  assert.equal(formatTime(61), '01:01');
  assert.throws(() => formatTime(-1), RangeError);
});
test('summary counts completed tasks', () => {
  assert.deepEqual(taskSummary([{ done: true }, { done: false }]), { done: 1, total: 2 });
  assert.deepEqual(taskSummary([]), { done: 0, total: 0 });
});
