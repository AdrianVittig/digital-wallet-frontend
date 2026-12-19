export interface WalletResponse {
  id: number;
  currentBalance: number;
  iban: string;
  userId: number;
}

export interface MonthSummary {
  income: number;
  expense: number;
  changeIncome: number | null;
  changeExpense: number | null;
}
