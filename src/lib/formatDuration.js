/**
 * Format a duration given in seconds with h, m, and s.
 * A zero hour or minute is left out. Seconds stay, including hundredths,
 * so close times can still be compared.
 *
 * Pass `columns` when several durations share a column. Single-digit
 * numbers are then padded with a space, and a missing hour or minute keeps
 * the width of that unit so h, m, and s line up in a monospace font.
 *
 * @param {number | string | null | undefined} totalSeconds
 * @param {{ hours?: boolean, minutes?: boolean }} [columns]
 * @returns {string}
 */
export function formatDuration(totalSeconds, columns) {
  const parts = splitDuration(totalSeconds);
  if (!parts) return '—';

  const aligned = columns != null;
  const showHours = !!(columns && columns.hours) || parts.hours > 0;
  const showMinutes = !!(columns && columns.minutes) || parts.minutes > 0;

  let text = '';
  if (showHours) text += unitSlot(parts.hours, 'h', aligned);
  if (showMinutes) text += unitSlot(parts.minutes, 'm', aligned);
  text += secondsSlot(parts.seconds, parts.fraction, aligned);
  return `${parts.sign}${text}`;
}

/**
 * Which unit columns a list of durations needs so every row can share one width.
 * @param {Array<number | string | null | undefined>} values
 * @returns {{ hours: boolean, minutes: boolean }}
 */
export function durationColumns(values) {
  let hours = false;
  let minutes = false;
  for (const value of values || []) {
    const parts = splitDuration(value);
    if (!parts) continue;
    if (parts.hours > 0) hours = true;
    if (parts.minutes > 0) minutes = true;
  }
  return { hours, minutes };
}

/**
 * @param {number | string | null | undefined} totalSeconds
 * @returns {{ sign: string, hours: number, minutes: number, seconds: number, fraction: string } | null}
 */
function splitDuration(totalSeconds) {
  const n = Number(totalSeconds);
  if (!isFinite(n)) return null;

  const totalCs = Math.round(Math.abs(n) * 100);
  const sign = n < 0 && totalCs !== 0 ? '-' : '';
  const centiseconds = totalCs % 100;
  let rest = Math.floor(totalCs / 100);
  const seconds = rest % 60;
  rest = Math.floor(rest / 60);
  const minutes = rest % 60;
  const hours = Math.floor(rest / 60);

  return {
    sign,
    hours,
    minutes,
    seconds,
    fraction: String(centiseconds).padStart(2, '0')
  };
}

/**
 * A unit and the space after it. A zero unit is blank, but the same width,
 * when the column is being aligned.
 * @param {number} value
 * @param {string} unit
 * @param {boolean} aligned
 */
function unitSlot(value, unit, aligned) {
  if (value <= 0) return aligned ? '    ' : '';
  const digits = aligned ? pad2(value) : String(value);
  return `${digits}${unit} `;
}

/**
 * @param {number} seconds
 * @param {string} fraction
 * @param {boolean} aligned
 */
function secondsSlot(seconds, fraction, aligned) {
  const digits = aligned ? pad2(seconds) : String(seconds);
  return `${digits}.${fraction}s`;
}

/**
 * @param {number} value
 */
function pad2(value) {
  const text = String(value);
  return text.length < 2 ? ` ${text}` : text;
}
