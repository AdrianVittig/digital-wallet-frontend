import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import type { ChartPoint } from "../types/Chart";

export default function ExpensesByCategoryPieChart({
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

  const CATEGORIES = [
    "FOOD",
    "TRANSPORT",
    "BILLS",
    "ENTERTAINMENT",
    "SHOPPING",
    "HEALTH",
    "EDUCATION",
    "OTHER",
  ] as const;

  return (
    <div className="chart-container" data-title={"Expenses by category"}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            label
            dataKey="expense"
            style={{ cursor: "pointer" }}
            nameKey={"label"}
          >
            {data.map((entry, index) => {
              return (
                <Cell
                  key={`cell-${[CATEGORIES[index]]}`}
                  fill={COLORS[index]}
                />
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
