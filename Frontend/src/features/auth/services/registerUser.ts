import type { AuthResponse } from "../types/auth";

type RegisterPayload = {
  email: string;
  password: string;
};

type ApiErrorResponse = {
  message?: string | string[];
};

function hasErrorMessage(value: unknown): value is ApiErrorResponse {
  return typeof value === "object" && value !== null && "message" in value;
}

export async function registerUser(
  payload: RegisterPayload,
): Promise<AuthResponse> {
  const response = await fetch(
    "https://expensetrackerusingai-wyr0.onrender.com/api/auth/register",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    },
  );

  const rawResult = (await response.json().catch(() => null)) as unknown;

  if (!response.ok) {
    const message = hasErrorMessage(rawResult)
      ? Array.isArray(rawResult.message)
        ? rawResult.message.join(", ")
        : rawResult.message || "Unable to register right now."
      : "Unable to register right now.";

    throw new Error(message);
  }

  return rawResult as AuthResponse;
}
