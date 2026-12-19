import type { WalletResponse } from "../types/Wallet";

export default function Wallet({ wallet }: { wallet: WalletResponse }) {
  return (
    <div className="wallet-container">
      <h2 className="wallet-balance">Balance: {wallet.currentBalance}</h2>
      <h5 className="wallet-iban">IBAN: {wallet.iban}</h5>
    </div>
  );
}
