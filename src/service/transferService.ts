import toast from "react-hot-toast";
import fetchAuthenticated from "../api/apiClient";
import type { AuthContextType } from "../types/Auth";

export async function getTransfers(context: AuthContextType) {
  if (!context.token) {
    return;
  }
  try {
    const res = await fetchAuthenticated(
      "/transfers",
      {
        method: "GET",
      },
      context.token,
    );

    return res;
  } catch {
    toast.error("Transfers could not fetch properly!");
  }
}
