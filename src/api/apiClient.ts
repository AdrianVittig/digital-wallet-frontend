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
    throw new Error(`Request failed! ${response.status}`);
  }

  const resText = await response.text();
  if (resText.length > 0) {
    return JSON.parse(resText);
  }
}
