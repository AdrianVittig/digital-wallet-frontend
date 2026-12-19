export const API_URL = `http://localhost:8084/api`;

export default async function fetchAuthenticated(
  endpoint: string,
  options: RequestInit,
  jwtToken: string,
) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${jwtToken}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Authentication failed! ${response.status}`);
  }

  return response.json();
}
