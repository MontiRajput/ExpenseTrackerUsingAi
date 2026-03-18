import { clearAuthStorage } from "../../auth/utils/authStorage";
import type { ExpenseItem } from "../types/expenseList";

type ApiErrorResponse = {
  message?: string | string[];
};

function hasErrorMessage(value: unknown): value is ApiErrorResponse {
  return typeof value === "object" && value !== null && "message" in value;
}

export async function getExpenses(): Promise<ExpenseItem[]> {
  const accessToken = localStorage.getItem("accessToken");

  const response = await fetch(
    "https://expensetrackerusingai-wyr0.onrender.com/api/expenses",
    {
      headers: {
        Authorization: `Bearer ${accessToken ?? ""}`,
      },
    },
  );

  const rawResult = (await response.json().catch(() => null)) as unknown;

  if (response.status === 401) {
    clearAuthStorage();
    throw new Error("Unauthorized");
  }

  if (!response.ok) {
    const message = hasErrorMessage(rawResult)
      ? Array.isArray(rawResult.message)
        ? rawResult.message.join(", ")
        : rawResult.message || "Unable to load expenses right now."
      : "Unable to load expenses right now.";

    throw new Error(message);
  }

  return rawResult as ExpenseItem[];
}
