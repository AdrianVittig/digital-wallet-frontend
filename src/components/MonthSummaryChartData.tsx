import {
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { ChartPoint } from "../types/Chart";

export default function MonthSummaryChartData({
  data,
}: {
  data: ChartPoint[];
}) {
  return (
    <div className="chart-container">
      <ResponsiveContainer>
        <LineChart data={data}>
          <Tooltip />
          <Legend />
          <XAxis dataKey="label" />
          <YAxis />
          <Line dataKey="expense" stroke="#fc3658" />
          <Line dataKey="income" stroke="#50ff4a" type="monotone" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
