import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { durationColumns, formatDuration } from './formatDuration.js';

describe('formatDuration', () => {
  it('shows hours, minutes, and seconds instead of a raw second count', () => {
    assert.equal(formatDuration(0), '0.00s');
    assert.equal(formatDuration(45.2), '45.20s');
    assert.equal(formatDuration(125.5), '2m 5.50s');
    assert.equal(formatDuration(3723.4), '1h 2m 3.40s');
    assert.equal(formatDuration('3661.09'), '1h 1m 1.09s');
  });

  it('leaves out a zero hour or minute', () => {
    assert.equal(formatDuration(3600), '1h 0.00s');
    assert.equal(formatDuration(60), '1m 0.00s');
    assert.equal(formatDuration(3630), '1h 30.00s');
  });

  it('rolls fractional seconds into the next minute or hour', () => {
    assert.equal(formatDuration(59.995), '1m 0.00s');
    assert.equal(formatDuration(3599.995), '1h 0.00s');
  });

  it('keeps a minus sign only when the rounded duration is not zero', () => {
    assert.equal(formatDuration(-125.5), '-2m 5.50s');
    assert.equal(formatDuration(-0.001), '0.00s');
  });

  it('returns a dash when the value is not a duration', () => {
    assert.equal(formatDuration(NaN), '—');
    assert.equal(formatDuration(undefined), '—');
    assert.equal(formatDuration('nope'), '—');
  });
});

describe('aligned durations', () => {
  const minutes = { hours: false, minutes: true };
  const both = { hours: true, minutes: true };

  it('pads a single digit so m and s line up', () => {
    const rows = [166.373, 427.65, 13 * 60 + 31].map((value) => formatDuration(value, minutes));
    assert.deepEqual(rows, [' 2m 46.37s', ' 7m  7.65s', '13m 31.00s']);
    assert.equal(new Set(rows.map((row) => row.indexOf('m'))).size, 1);
    assert.equal(new Set(rows.map((row) => row.lastIndexOf('s'))).size, 1);
  });

  it('keeps a blank hour slot when another row has hours', () => {
    const rows = [166.373, 3723.4, 45.2].map((value) => formatDuration(value, both));
    assert.deepEqual(rows, ['     2m 46.37s', ' 1h  2m  3.40s', '        45.20s']);
    assert.equal(rows[0].indexOf('m'), rows[1].indexOf('m'));
    assert.equal(new Set(rows.map((row) => row.length)).size, 1);
    assert.equal(new Set(rows.map((row) => row.lastIndexOf('s'))).size, 1);
  });

  it('picks columns from the whole list', () => {
    assert.deepEqual(durationColumns([45, 12]), { hours: false, minutes: false });
    assert.deepEqual(durationColumns([45, 125]), { hours: false, minutes: true });
    assert.deepEqual(durationColumns([125, 3723.4, 'nope']), { hours: true, minutes: true });
    assert.deepEqual(durationColumns([-3600, 30]), { hours: true, minutes: false });
  });
});
