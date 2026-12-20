import { useContext } from "react";
import { DataContext } from "./DataContext";

export const useChartData = () => {
  return useContext(DataContext);
};
