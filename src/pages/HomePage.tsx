import { useCallback, useEffect, useState } from "react";
import Wallet from "../components/Wallet";
import { getWallet } from "../service/walletService";
import { useAuth } from "../context/useAuth";
import { type TransferFilters, type TransferResponse } from "../types/Transfer";
import TransferList from "../components/TransferList";
import TransferForm from "../components/TransferForm";
import MonthSummaryChartData from "../components/MonthSummaryChartData";
import NavigationBar from "../components/NavigationBar";
import type { WalletResponse } from "../types/Wallet";
import { getTransfers } from "../service/transferService";
import { useChartData } from "../context/data/useChartData";

export default function HomePage() {
  const [wallet, setWallet] = useState<WalletResponse | null>(null);
  const [transfers, setTransfers] = useState<TransferResponse[]>([]);
  const [filters, setFilters] = useState<TransferFilters>({});
  const context = useAuth();
  const dataContext = useChartData();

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

  const updateDashboard = useCallback(async () => {
    await loadWallet();
    await loadTransfers();
  }, [context.token, loadTransfers, loadWallet]);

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
          <Wallet wallet={wallet} monthSummary={dataContext.monthSummary} />
          <TransferList
            transferList={transfers}
            setFilters={setFilters}
            fromIban={wallet.iban}
          />{" "}
          <TransferForm onSuccess={updateDashboard} />
          <MonthSummaryChartData data={dataContext.chartPoints} />
        </div>
      </>
    );
  } else {
    return <p>Loading...</p>;
  }
}
