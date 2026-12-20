/**
 * Determine the status of a connected platform from its handle and cached data.
 * Returns: 'connected' | 'error' | 'not_connected'
 */
export function getPlatformStatus(platformHandle, platformData) {
  const hasHandle =
    typeof platformHandle === 'string' && platformHandle.trim().length > 0;

  if (!hasHandle) {
    return 'not_connected';
  }

  if (!platformData || typeof platformData !== 'object') {
    return 'not_connected';
  }

  if (platformData.error) {
    return 'error';
  }

  if (Object.keys(platformData).length === 0) {
    return 'not_connected';
  }

  return 'connected';
}
