import type { DashboardSummary } from "../types/dashboard";

type ApiErrorResponse = {
  message?: string | string[];
};

function hasErrorMessage(value: unknown): value is ApiErrorResponse {
  return typeof value === "object" && value !== null && "message" in value;
}

export async function getDashboardSummary(): Promise<DashboardSummary> {
  const accessToken = localStorage.getItem("accessToken");

  const response = await fetch(
    "https://expensetrackerusingai-wyr0.onrender.com/api/dashboard/summary",
    {
      headers: {
        Authorization: `Bearer ${accessToken ?? ""}`,
      },
    },
  );

  const rawResult = (await response.json().catch(() => null)) as unknown;

  if (!response.ok) {
    const message = hasErrorMessage(rawResult)
      ? Array.isArray(rawResult.message)
        ? rawResult.message.join(", ")
        : rawResult.message || "Unable to load dashboard summary."
      : "Unable to load dashboard summary.";

    throw new Error(message);
  }

  return rawResult as DashboardSummary;
}
