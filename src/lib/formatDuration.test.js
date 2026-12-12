import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { formatDuration } from './formatDuration.js';

describe('formatDuration', () => {
  it('shows hours, minutes, and seconds instead of a raw second count', () => {
    assert.equal(formatDuration(0), '0:00:00.00');
    assert.equal(formatDuration(45.2), '0:00:45.20');
    assert.equal(formatDuration(125.5), '0:02:05.50');
    assert.equal(formatDuration(3723.4), '1:02:03.40');
    assert.equal(formatDuration('3661.09'), '1:01:01.09');
  });

  it('rolls fractional seconds into the next minute or hour', () => {
    assert.equal(formatDuration(59.995), '0:01:00.00');
    assert.equal(formatDuration(3599.995), '1:00:00.00');
  });

  it('keeps a minus sign only when the rounded duration is not zero', () => {
    assert.equal(formatDuration(-125.5), '-0:02:05.50');
    assert.equal(formatDuration(-0.001), '0:00:00.00');
  });

  it('returns a dash when the value is not a duration', () => {
    assert.equal(formatDuration(NaN), '—');
    assert.equal(formatDuration(undefined), '—');
    assert.equal(formatDuration('nope'), '—');
  });
});
