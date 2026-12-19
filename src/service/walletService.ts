import toast from "react-hot-toast";
import fetchAuthenticated from "../api/apiClient";
import type { AuthContextType } from "../types/Auth";

export async function getWallet(context: AuthContextType) {
  if (!context.token) {
    return;
  }
  try {
    const res = await fetchAuthenticated(
      "/wallet",
      {
        method: "GET",
      },
      context.token,
    );

    return res;
  } catch {
    toast.error("Wallet could not fetch properly!");
  }
}
