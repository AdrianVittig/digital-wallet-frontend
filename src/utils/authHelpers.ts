export function getTokenExp(token: string): number {
  const tokenPayload = token
    ?.split(".")[1]
    .replaceAll("-", "+")
    .replaceAll("_", "/");

  if (!tokenPayload) {
    return NaN;
  }

  const tokenExp = JSON.parse(atob(tokenPayload)).exp * 1000 - Date.now();
  return tokenExp;
}
