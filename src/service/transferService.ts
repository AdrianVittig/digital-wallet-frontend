import toast from "react-hot-toast";
import fetchAuthenticated from "../api/apiClient";
import type { AuthContextType } from "../types/Auth";
import type { TransferFilters, TransferRequest } from "../types/Transfer";

export async function getTransfers(
  context: AuthContextType,
  filters?: TransferFilters,
) {
  if (!context.token) {
    return;
  }
  const params = new URLSearchParams();
  if (filters) {
    for (const [key, value] of Object.entries(filters)) {
      if (value) {
        params.append(key, String(value));
      }
    }
  }

  try {
    const res = await fetchAuthenticated(
      `/transfers?${params}`,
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

export async function createTransfer(
  context: AuthContextType,
  { transferData }: { transferData: TransferRequest },
) {
  if (!context.token) {
    return;
  }
  const res = await fetchAuthenticated(
    "/transfers",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(transferData),
    },
    context.token,
  );

  return res;
}

export async function getMonthlyStatistics(context: AuthContextType) {
  if (!context.token) {
    return;
  }

  const res = await fetchAuthenticated(
    "/transfers/monthly",
    {
      method: "GET",
    },
    context.token,
  );

  return res;
}

export async function getExpensesForAllCategories(context: AuthContextType) {
  if (!context.token) {
    return;
  }

  const res = await fetchAuthenticated(
    "/transfers/monthly/expenses/category",
    {
      method: "GET",
    },
    context.token,
  );

  return res;
}
