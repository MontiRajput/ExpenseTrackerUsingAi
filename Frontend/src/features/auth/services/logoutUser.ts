export async function logoutUser(): Promise<void> {
  const refreshToken = localStorage.getItem("refreshToken");

  if (!refreshToken) {
    return;
  }

  await fetch("http://localhost:3000/api/auth/logout", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${refreshToken}`,
    },
  });
}
