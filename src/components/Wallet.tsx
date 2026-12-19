import toast from "react-hot-toast";
import type { MonthSummary, WalletResponse } from "../types/Wallet";

export default function Wallet({
  wallet,
  monthSummary,
}: {
  wallet: WalletResponse;
  monthSummary: MonthSummary | null;
}) {
  console.log(monthSummary);

  return (
    <div className="wallet-container">
      <h2 className="wallet-balance">
        Balance: {wallet.currentBalance.toFixed(2)} EUR
      </h2>
      <h5 className="wallet-iban">IBAN: {wallet.iban}</h5>
      <button
        className="btn-copy-iban"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(wallet.iban);
            toast.success("IBAN copied successfully!");
          } catch {
            toast.error("An error occurred!");
          }
        }}
      >
        Copy IBAN
      </button>
      {monthSummary && (
        <div className="wallet-summary">
          <p className="summary-income">
            Income: {monthSummary.income.toFixed(2)} EUR
          </p>
          <p className="summary-expense">
            Expenses: {monthSummary.expense.toFixed(2)} EUR
          </p>
          <p
            className={
              monthSummary.changeIncome === null
                ? "summary-neutral"
                : monthSummary.changeIncome >= 0
                  ? "summary-positive"
                  : "summary-negative"
            }
          >
            Change Income (%)
            {monthSummary.changeIncome !== null
              ? ` ${monthSummary.changeIncome.toFixed(1)} %`
              : ` ---`}
          </p>
          <p
            className={
              monthSummary.changeExpense === null
                ? "summary-neutral"
                : monthSummary.expense <= 0
                  ? "summary-positive"
                  : "summary-negative"
            }
          >
            Change Expenses (%)
            {monthSummary.changeExpense !== null
              ? ` ${monthSummary.changeExpense.toFixed(1)} %`
              : ` ---`}
          </p>
        </div>
      )}
    </div>
  );
}
