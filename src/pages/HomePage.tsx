import { useCallback, useEffect, useState } from "react";
import Wallet from "../components/Wallet";
import type { WalletResponse } from "../types/Wallet";
import { getWallet } from "../service/walletService";
import { useAuth } from "../context/useAuth";
import { getTransfers } from "../service/transferService";
import type { TransferResponse } from "../types/Transfer";
import TransferList from "../components/TransferList";
import TransferForm from "../components/TransferForm";

export default function HomePage() {
  const [wallet, setWallet] = useState<WalletResponse | null>(null);
  const [transfers, setTransfers] = useState<TransferResponse[]>([]);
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
    const response = await getTransfers(context);
    setTransfers(response.content);
  }, [context.token]);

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
      <div className="dashboard">
        <Wallet wallet={wallet} /> <TransferList transferList={transfers} />{" "}
        <TransferForm onSuccess={updateDashboard} />
      </div>
    );
  } else {
    return <p>Loading...</p>;
  }
}
