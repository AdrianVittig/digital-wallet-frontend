import type { TransferCategory } from "../utils/enums";

export interface ChartPoint {
  label: string;
  income?: number;
  expense: number;
}
export interface MonthlyStatistics {
  month: number;
  year: number;
  expense: number;
  income: number;
  changeIncome: number | null;
  changeExpense: number | null;
}

export interface ExpensesByCategories {
  expense: number;
  category: TransferCategory;
  changeIncome: number | null;
  changeExpense: number | null;
}

export interface DataContextType {
  chartPoints: ChartPoint[];
  monthSummary: MonthlyStatistics | null;
  categoryPoints: ChartPoint[];
}
