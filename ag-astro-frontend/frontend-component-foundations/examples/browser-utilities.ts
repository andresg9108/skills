export async function getJson<T>(url: URL, decode: (payload: unknown) => T, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal, headers: { Accept: 'application/json' } });
  if (!response.ok) throw new Error(`Request failed (${response.status}).`);
  const payload: unknown = await response.json();
  return decode(payload);
}

// Base is a trusted absolute directory URL ending in a slash.
export function detailUrl(base: URL, id: number): URL {
  if (!Number.isSafeInteger(id) || id < 1) throw new Error('Invalid record ID.');
  const url = new URL('inventory/detail/', base);
  url.searchParams.set('id', String(id));
  return url;
}

export function readLabel(payload: unknown): string {
  if (typeof payload !== 'object' || payload === null || !('label' in payload) || typeof payload.label !== 'string') {
    throw new Error('Invalid inventory response.');
  }
  return payload.label;
}
