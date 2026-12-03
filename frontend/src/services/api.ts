// Servicios conservados como referencia. El frontend estático no importa este módulo.
export const apiFetch = async (
  endpoint: string,
  options: RequestInit = {},
): Promise<Response> => {
  // Antes: return fetch(`${API_BASE_URL}${endpoint}`, options);
  throw new Error(`API desactivada: ${options.method ?? 'GET'} ${endpoint}`);
};

export const authenticatedFetch = async (
  endpoint: string,
  token: string,
  options: RequestInit = {},
): Promise<Response> => {
  return apiFetch(endpoint, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${token}`,
    },
  });
};
