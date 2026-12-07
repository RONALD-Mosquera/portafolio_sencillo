'use client';

import { useCallback, useSyncExternalStore } from 'react';

/**
 * Suscripción SSR-safe a una media query (useSyncExternalStore evita desajustes
 * de hidratación: en servidor devuelve `serverValue`).
 */
export function useMediaQuery(query: string, serverValue = false): boolean {
  const subscribe = useCallback(
    (notify: () => void) => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', notify);
      return () => mql.removeEventListener('change', notify);
    },
    [query]
  );
  const getSnapshot = useCallback(() => window.matchMedia(query).matches, [query]);
  return useSyncExternalStore(subscribe, getSnapshot, () => serverValue);
}

/** Dispositivo con puntero táctil principal (móvil/tablet). */
export const useCoarsePointer = () => useMediaQuery('(pointer: coarse)');

/** Preferencia del sistema por menos animación. */
export const usePrefersReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)');

/** Viewport >= lg (1024px): layout de escritorio con HUD superpuesto. */
export const useIsDesktop = () => useMediaQuery('(min-width: 1024px)');

/** ¿Soporta la Fullscreen API en elementos arbitrarios? (iOS Safari no). */
export function canFullscreenElements(): boolean {
  if (typeof document === 'undefined') return false;
  const d = document as Document & { webkitFullscreenEnabled?: boolean };
  return !!(d.fullscreenEnabled || d.webkitFullscreenEnabled);
}
