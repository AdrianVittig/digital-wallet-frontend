import type { MonthlyStatistics } from "../types/Chart";
export function calculateMonthSummary(
  data: MonthlyStatistics[],
  date: Date,
): MonthlyStatistics {
  const month = date.getMonth() + 1;
  const year = date.getFullYear();

  let prevMonth = month - 1;
  let prevYear = year;

  if (month === 1) {
    prevMonth = 12;
    prevYear = prevYear - 1;
  }

  const found = data.find((d) => d.month === month && d.year === year);

  const prevMonthFound = data.find(
    (d) => d.month === prevMonth && d.year === prevYear,
  );

  if (!found) {
    return {
      income: 0,
      expense: 0,
      changeIncome: null,
      changeExpense: null,
      year: new Date().getFullYear(),
      month: new Date().getMonth(),
    };
  }

  if (!prevMonthFound) {
    return {
      income: found.income,
      expense: found.expense,
      changeIncome: null,
      changeExpense: null,
      year: found.year,
      month: found.month,
    };
  }

  return {
    income: found.income,
    expense: found.expense,
    year: found.year,
    month: found.month,
    changeIncome: calculateChange(found.income, prevMonthFound.income),
    changeExpense: calculateChange(found.expense, prevMonthFound.expense),
  };
}

function calculateChange(current: number, previous: number): number | null {
  if (previous === 0) {
    return null;
  }
  return ((current - previous) / previous) * 100;
}
