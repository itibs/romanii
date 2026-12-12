import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { formatDuration } from './formatDuration.js';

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
