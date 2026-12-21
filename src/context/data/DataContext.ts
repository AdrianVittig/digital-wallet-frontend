import { createContext } from "react";
import type { DataContextType } from "../../types/Chart";

export const DataContext = createContext<DataContextType>({
  chartPoints: [],
  monthSummary: null,
  categoryPoints: [],
});
