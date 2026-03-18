export function isUserLoggedIn(): boolean {
  return Boolean(localStorage.getItem("accessToken"));
}

export function clearAuthStorage(): void {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");
  localStorage.removeItem("authUser");
}
