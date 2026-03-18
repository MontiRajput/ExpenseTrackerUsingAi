export async function logoutUser(): Promise<void> {
  const refreshToken = localStorage.getItem("refreshToken");

  if (!refreshToken) {
    return;
  }

  await fetch(
    "https://expensetrackerusingai-wyr0.onrender.com/api/auth/logout",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${refreshToken}`,
      },
    },
  );
}
