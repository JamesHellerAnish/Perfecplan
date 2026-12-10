/**
 * Link-mesh helpers for the programmatic pages.
 *
 * "Nearby" lists are the next N entries after the current one in the source
 * list (wrapping round), so every page links forward and the whole set stays
 * reachable without the same few pages hogging every link.
 */
export function nextAfter<T>(list: T[], index: number, n: number): T[] {
  const out: T[] = []
  for (let i = 1; i < list.length && out.length < n; i++) {
    out.push(list[(index + i) % list.length])
  }
  return out
}
