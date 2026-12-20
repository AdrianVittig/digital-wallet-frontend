import { Pie, PieChart, ResponsiveContainer } from "recharts";
import type { ChartPoint } from "../types/Chart";

export default function ExpensesByCategoryPieChart({
  data,
}: {
  data: ChartPoint[];
}) {
  return (
    <div className="chart-container">
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            startAngle={180}
            endAngle={0}
            cx="50%"
            cy="100%"
            label
            dataKey="expense"
            fill="red"
            style={{ cursor: "pointer" }}
          ></Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
