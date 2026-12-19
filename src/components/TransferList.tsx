import type { TransferFilters, TransferResponse } from "../types/Transfer";
import TransferFiltersForm from "./TransferFiltersForm";

export default function TransferList({
  transferList,
  setFilters,
}: {
  transferList: TransferResponse[];
  setFilters: (filters: TransferFilters) => void;
}) {
  return (
    <div className="transfers-container">
      <ul className="transfers-list">
        {transferList.map((t) => (
          <li className="transfers-list-li" key={t.id}>
            <p className="transfers-list-li-amount">
              {t.amount.toFixed(2)} EUR
            </p>
            <p className="transfers-list-li-toIban">To: {t.toIban}</p>
            <p className="transfers-list-li-createdAt">
              Created at:{" "}
              {new Date(t.createdAt).toLocaleString("bg-BG", {
                dateStyle: "medium",
                timeStyle: "short",
              })}
            </p>
          </li>
        ))}
      </ul>
      <TransferFiltersForm setFilters={setFilters} />
    </div>
  );
}
