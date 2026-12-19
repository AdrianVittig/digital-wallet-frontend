import type { ChartPoint, MonthlyStatistics } from "../types/Chart";

export function createChartData({
  data,
}: {
  data: MonthlyStatistics[];
}): ChartPoint[] {
  const res = data.map((d) => {
    return {
      label: `${d.year}/${d.month}`,
      income: d.income,
      expense: d.expense,
    };
  });

  return res;
}
