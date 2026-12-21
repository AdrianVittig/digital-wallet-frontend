import ExpensesByCategoryPieChart from "../components/ExpensesByCategoryPieChart";
import ExpensesByMonthPieChart from "../components/ExpensesByMonthPieChart";
import MonthSummaryChartData from "../components/MonthSummaryChartData";
import NavigationBar from "../components/NavigationBar";
import { useChartData } from "../context/data/useChartData";
import { useAuth } from "../context/useAuth";

export default function AnalyticsPage() {
  const context = useAuth();
  const dataContext = useChartData();
  if (!context || !context.token) {
    return;
  }

  return (
    <>
      <NavigationBar />
      <div className="charts-container">
        <MonthSummaryChartData data={dataContext.chartPoints} />
        <ExpensesByMonthPieChart data={dataContext.chartPoints} />
        <ExpensesByCategoryPieChart data={dataContext.categoryPoints} />
      </div>
    </>
  );
}
