import { useCallback, useEffect, useState } from "react";
import Wallet from "../components/Wallet";
import { getWallet } from "../service/walletService";
import { useAuth } from "../context/useAuth";
import TransferList from "../components/TransferList";
import TransferForm from "../components/TransferForm";
import MonthSummaryChartData from "../components/MonthSummaryChartData";
import NavigationBar from "../components/NavigationBar";
import type { WalletResponse } from "../types/Wallet";
import { getTransfers } from "../service/transferService";
import { useChartData } from "../context/data/useChartData";
import type {
  TransferFilters,
  TransferParams,
  TransferResponse,
} from "../types/Transfer";

export default function HomePage() {
  const [wallet, setWallet] = useState<WalletResponse | null>(null);
  const [transfers, setTransfers] = useState<TransferResponse[]>([]);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [queryParams, setQueryParams] = useState<TransferParams>({
    page: 0,
    filters: {},
  });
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
    const response = await getTransfers({
      context,
      paramsData: queryParams,
    });
    setTotalPages(response.totalPages);
    setTransfers(response.content);
  }, [context.token, queryParams]);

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

  function handlePageChange(page: number) {
    setQueryParams((prev) => ({ ...prev, page }));
  }

  function handleFiltersChange(filters: TransferFilters) {
    setQueryParams((prev) => ({ ...prev, filters, page: 0 }));
  }

  if (wallet) {
    return (
      <>
        <NavigationBar />
        <div className="dashboard">
          <Wallet wallet={wallet} monthSummary={dataContext.monthSummary} />
          <TransferList
            transferList={transfers}
            setFilters={handleFiltersChange}
            fromIban={wallet.iban}
            page={queryParams.page}
            setPage={handlePageChange}
            totalPages={totalPages}
          />
          <TransferForm onSuccess={updateDashboard} />
          <MonthSummaryChartData data={dataContext.chartPoints} />
        </div>
      </>
    );
  } else {
    return <p>Loading...</p>;
  }
}
