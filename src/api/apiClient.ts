import toast from "react-hot-toast";
import type { AuthContextType } from "../types/Auth";

export const API_URL = `http://localhost:8084/api`;

export default async function fetchAuthenticated(
  endpoint: string,
  options: RequestInit,
  context: AuthContextType,
) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${context.token}`,
    },
  });

  if (response.status === 401) {
    toast.error("Session has expired!", { id: "id" });
    context.contextLogout();
  }

  if (!response.ok) {
    throw new Error(`Request failed! ${response.status}`);
  }

  const resText = await response.text();
  if (resText.length > 0) {
    return JSON.parse(resText);
  }
}
