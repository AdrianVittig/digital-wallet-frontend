import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import type { ChartPoint } from "../types/Chart";

export default function ExpensesByMonthPieChart({
  data,
}: {
  data: ChartPoint[];
}) {
  const COLORS = [
    "#5ceaf0",
    "#3b82f6",
    "#6366f1",
    "#a855f7",
    "#ec4899",
    "#ff6b57",
    "#f59e0b",
    "#eab308",
    "#84cc16",
    "#22c55e",
    "#14b8a6",
    "#64748b",
  ];

  const MONTHS = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ] as const;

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
            nameKey={"label"}
          >
            {data.map((entry, index) => {
              return (
                <Cell key={`cell-${[MONTHS[index]]}`} fill={COLORS[index]} />
              );
            })}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
