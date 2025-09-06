/**
 * Normalise un handle pour la comparaison
 * Gère l'encodage/décodage URL et les caractères spéciaux
 */
export function normalizeHandle(handle: string): string {
  try {
    const decoded = decodeURIComponent(handle);
    return decoded.toLowerCase().trim();
  } catch {
    return handle.toLowerCase().trim();
  }
}

/**
 * Compare deux handles en tenant compte de l'encodage
 */
export function compareHandles(handle1: string, handle2: string): boolean {
  const normalized1 = normalizeHandle(handle1);
  const normalized2 = normalizeHandle(handle2);

  return (
    normalized1 === normalized2 ||
    normalizeHandle(encodeURIComponent(handle1)) === normalized2 ||
    normalized1 === normalizeHandle(encodeURIComponent(handle2))
  );
}
