/**
 * Registration deadlines configuration
 */

// Ilorin campus registration deadline: Monday, November 9, 2026 at 8:00:00 AM WAT (UTC+1)
// WAT (West Africa Time) is UTC+1 with no daylight saving time.
// 8:00 AM WAT = 07:00:00 UTC
export const ILORIN_DEADLINE_ISO = '2026-11-09T08:00:00+01:00';
export const ILORIN_DEADLINE_UTC = '2026-11-09T07:00:00Z';
export const ILORIN_DEADLINE_TIMESTAMP = new Date(ILORIN_DEADLINE_UTC).getTime(); // 1794207600000

export const ILORIN_DEADLINE_FORMATTED = 'Monday, November 9, 2026 at 8:00 AM WAT';

/**
 * Checks whether registration for Ilorin campus is closed.
 * @param currentTimeMs Optional timestamp to check against (defaults to Date.now())
 */
export function isIlorinRegistrationClosed(currentTimeMs: number = Date.now()): boolean {
  return currentTimeMs >= ILORIN_DEADLINE_TIMESTAMP;
}

/**
 * Checks whether registration for Ogbomosho campus is closed.
 */
export function isOgbomoshoRegistrationClosed(): boolean {
  return true;
}

/**
 * Checks whether registration for a given campus is closed.
 */
export function isCampusRegistrationClosed(
  campusId: string | undefined,
  currentTimeMs: number = Date.now()
): boolean {
  const key = (campusId ?? '').toLowerCase();
  if (key === 'ilorin') return isIlorinRegistrationClosed(currentTimeMs);
  if (key === 'ogbomosho') return isOgbomoshoRegistrationClosed();
  return false;
}

/**
 * Returns the closed registration message for a closed campus.
 */
export function getCampusClosedMessage(campusId: string | undefined): string {
  const key = (campusId ?? '').toLowerCase();
  if (key === 'ilorin') {
    return `Registration for Ilorin campus closed on ${ILORIN_DEADLINE_FORMATTED}. Orders are no longer accepted.`;
  }
  if (key === 'ogbomosho') {
    return 'Registration and ordering for Ogbomosho campus is now closed. Orders are no longer accepted.';
  }
  return 'Registration and ordering for this campus is currently closed.';
}

/**
 * Subscriber helper for React useSyncExternalStore
 */
export function subscribeToTime(callback: () => void): () => void {
  const interval = setInterval(callback, 2000);
  return () => clearInterval(interval);
}

export function getIlorinClosedSnapshot(): boolean {
  return isIlorinRegistrationClosed();
}
