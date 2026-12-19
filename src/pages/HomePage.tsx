import { useCallback, useEffect, useState } from "react";
import Wallet from "../components/Wallet";
import { type MonthSummary, type WalletResponse } from "../types/Wallet";
import { getWallet } from "../service/walletService";
import { useAuth } from "../context/useAuth";
import { getMonthlyStatistics, getTransfers } from "../service/transferService";
import { type TransferFilters, type TransferResponse } from "../types/Transfer";
import TransferList from "../components/TransferList";
import TransferForm from "../components/TransferForm";
import ChartData from "../components/ChartData";
import type { ChartPoint } from "../types/Chart";
import { createChartData } from "../utils/createChartData";
import NavigationBar from "../components/NavigationBar";
import { calculateMonthSummary } from "../utils/monthSummary";

export default function HomePage() {
  const [wallet, setWallet] = useState<WalletResponse | null>(null);
  const [transfers, setTransfers] = useState<TransferResponse[]>([]);
  const [chartPoints, setChartPoints] = useState<ChartPoint[]>([]);
  const [monthSummary, setMonthSummary] = useState<MonthSummary | null>(null);
  const [filters, setFilters] = useState<TransferFilters>({});
  const context = useAuth();

  const loadWallet = useCallback(async () => {
    if (!context || !context.token) {
      return;
    }
    const response = await getWallet(context);
    setWallet(response);
  }, [context.token]);

  const loadTransfers = useCallback(async () => {
    if (!context || !context.token) {
      return;
    }
    const response = await getTransfers(context, filters);
    setTransfers(response.content);
  }, [context.token, filters]);

  const getData = useCallback(async () => {
    if (!context || !context.token) {
      return;
    }
    const response = await getMonthlyStatistics(context);
    const res = createChartData({ data: response });
    const summaryRes = calculateMonthSummary(response, new Date());
    if (summaryRes) setMonthSummary(summaryRes);
    setChartPoints(res);
  }, [context.token, getMonthlyStatistics]);

  const updateDashboard = useCallback(async () => {
    await loadWallet();
    await loadTransfers();
    await getData();
  }, [context.token, loadTransfers, loadWallet, getData]);

  useEffect(() => {
    async function loadDashboard() {
      await updateDashboard();
    }

    loadDashboard();
  }, [context.token, updateDashboard]);

  if (wallet) {
    return (
      <>
        <NavigationBar />
        <div className="dashboard">
          <Wallet wallet={wallet} monthSummary={monthSummary} />
          <TransferList transferList={transfers} setFilters={setFilters} />{" "}
          <TransferForm onSuccess={updateDashboard} />
          <ChartData data={chartPoints} />
        </div>
      </>
    );
  } else {
    return <p>Loading...</p>;
  }
}
