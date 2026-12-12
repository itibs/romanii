/**
 * Format a duration given in seconds as hours:minutes:seconds.
 * Hundredths stay visible so close times can still be compared.
 *
 * @param {number | string | null | undefined} totalSeconds
 * @returns {string}
 */
export function formatDuration(totalSeconds) {
  const n = Number(totalSeconds);
  if (!isFinite(n)) return '—';

  const totalCs = Math.round(Math.abs(n) * 100);
  const sign = n < 0 && totalCs !== 0 ? '-' : '';
  const centiseconds = totalCs % 100;
  let rest = Math.floor(totalCs / 100);
  const seconds = rest % 60;
  rest = Math.floor(rest / 60);
  const minutes = rest % 60;
  const hours = Math.floor(rest / 60);
  const pad = (/** @type {number} */ value) => String(value).padStart(2, '0');

  return `${sign}${hours}:${pad(minutes)}:${pad(seconds)}.${pad(centiseconds)}`;
}
