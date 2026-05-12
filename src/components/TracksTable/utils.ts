/**
 * Formatters and helpers for TracksTable.
 *
 * Keeping these as pure functions makes them easy to unit-test and lets us reuse them
 * for things like CSV export later.
 */

/**
 * Format a stream count into a compact, human-readable string.
 *
 *   2_510_000_000 -> "2.51B"
 *   985_000_000   -> "985M"
 *   720_000_000   -> "720M"
 *
 * TODO: implement this. Hint — divide by 1e9 / 1e6 / 1e3 and use toFixed for the decimal.
 */
export function formatStreams(_value: number): string {
  // TODO: implement
  return '';
}

/**
 * Format an ISO date string into a readable label.
 *
 *   "2023-01-13" -> "Jan 13, 2023"
 *
 * TODO: implement this. `Intl.DateTimeFormat` is your friend.
 */
export function formatReleaseDate(_value: string): string {
  // TODO: implement
  return '';
}
