export function getApiBaseUrl() {
  return process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000';
}

export async function apiFetch(path: string, init?: RequestInit) {
  const url = `${getApiBaseUrl()}${path.startsWith('/') ? path : `/${path}`}`;
  const res = await fetch(url, init);
  const contentType = res.headers.get('content-type') || '';
  if (!res.ok) {
    let msg = `HTTP ${res.status}`;
    try {
      if (contentType.includes('application/json')) {
        const j = await res.json();
        msg += `: ${JSON.stringify(j)}`;
      } else {
        const t = await res.text();
        msg += `: ${t}`;
      }
    } catch {
      // ignore
    }
    throw new Error(msg);
  }
  if (contentType.includes('application/json')) return res.json();
  return res.text();
}
