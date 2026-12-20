import { useCallback, useEffect, useState, type ReactNode } from "react";
import { DataContext } from "./DataContext";
import { useAuth } from "../useAuth";
import { getMonthlyStatistics } from "../../service/transferService";
import { createChartData } from "../../utils/createChartData";
import { calculateMonthSummary } from "../../utils/monthSummary";
import type { ChartPoint, MonthlyStatistics } from "../../types/Chart";

export default function DataProvider({ children }: { children: ReactNode }) {
  const [chartPoints, setChartPoints] = useState<ChartPoint[]>([]);
  const [monthSummary, setMonthSummary] = useState<MonthlyStatistics | null>(
    null,
  );

  const context = useAuth();

  const getData = useCallback(async () => {
    if (!context || !context.token) {
      return;
    }
    const response = await getMonthlyStatistics(context);
    const res = createChartData({ data: response });
    const summaryRes = calculateMonthSummary(response, new Date());
    console.log(summaryRes);

    if (summaryRes) setMonthSummary(summaryRes);
    setChartPoints(res);
  }, [context.token, getMonthlyStatistics]);

  useEffect(() => {
    async function loadData() {
      await getData();
    }
    loadData();
  }, [context.token, getData]);

  if (monthSummary) {
    return (
      <DataContext.Provider value={{ chartPoints, monthSummary }}>
        {children}
      </DataContext.Provider>
    );
  }
}
