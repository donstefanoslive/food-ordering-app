const explicitBase = import.meta.env.VITE_API_BASE_URL as string | undefined;

export const API_BASE_URL = explicitBase ?? `${window.location.origin}/api`;

function getToken() {
  return localStorage.getItem('ibands_token');
}

export async function http<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  const token = getToken();

  if (token) headers.set('Authorization', `Bearer ${token}`);
  if (init.method && ['POST', 'PATCH', 'PUT', 'DELETE'].includes(init.method.toUpperCase())) {
    headers.set('X-IBANDS-CSRF', '1');
  }
  if (!headers.has('Content-Type') && init.body) headers.set('Content-Type', 'application/json');

  const response = await fetch(`${API_BASE_URL}${path}`, { ...init, headers });
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return (await response.json()) as T;
}
