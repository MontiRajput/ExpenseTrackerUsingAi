import { clearAuthStorage } from "../../auth/utils/authStorage";
import type { CreateExpensePayload } from "../types/expense";

type ApiErrorResponse = {
  message?: string | string[];
};

function hasErrorMessage(value: unknown): value is ApiErrorResponse {
  return typeof value === "object" && value !== null && "message" in value;
}

export async function createExpense(
  payload: CreateExpensePayload,
): Promise<void> {
  const accessToken = localStorage.getItem("accessToken");

  const response = await fetch(
    "https://expensetrackerusingai-wyr0.onrender.com/api/expenses",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken ?? ""}`,
      },
      body: JSON.stringify(payload),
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
        : rawResult.message || "Unable to save expense right now."
      : "Unable to save expense right now.";

    throw new Error(message);
  }
}
