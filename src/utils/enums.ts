export const TransferCategory = [
  "FOOD",
  "TRANSPORT",
  "BILLS",
  "ENTERTAINMENT",
  "SHOPPING",
  "HEALTH",
  "EDUCATION",
  "OTHER",
] as const;

export type TransferCategory = (typeof TransferCategory)[number];
