/**
 * Format a duration given in seconds with h, m, and s.
 * A zero hour or minute is left out. Seconds stay, including hundredths,
 * so close times can still be compared.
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
  const fraction = String(centiseconds).padStart(2, '0');

  /** @type {string[]} */
  const parts = [];
  if (hours > 0) parts.push(`${hours}h`);
  if (minutes > 0) parts.push(`${minutes}m`);
  parts.push(`${seconds}.${fraction}s`);

  return `${sign}${parts.join(' ')}`;
}
