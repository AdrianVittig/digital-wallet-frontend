import type { TransferFilters, TransferResponse } from "../types/Transfer";
import TransferFiltersForm from "./TransferFiltersForm";

export default function TransferList({
  transferList,
  setFilters,
  fromIban,
  page,
  setPage,
  totalPages,
}: {
  transferList: TransferResponse[];
  setFilters: (filters: TransferFilters) => void;
  fromIban: string;
  page: number;
  setPage: (value: number) => void;
  totalPages: number;
}) {
  return (
    <div className="transfers-container">
      <details className="filters-toggle">
        <summary>Filters</summary>
        <TransferFiltersForm setFilters={setFilters} />
      </details>
      <ul className="transfers-list">
        {transferList.map((t) => (
          <li
            className={`transfers-list-li ${t.fromIban === fromIban ? "outgoing" : "incoming"}`}
            key={t.id}
          >
            <p
              className={`transfers-list-li-amount ${t.fromIban === fromIban ? "outgoing" : "incoming"}`}
            >
              {t.fromIban === fromIban ? "-" : "+"} {t.amount.toFixed(2)} EUR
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

      <div className="pagination">
        <button
          disabled={page <= 0}
          onClick={() => setPage(page - 1)}
          className="btn-previous"
        >
          Previous
        </button>
        <button
          disabled={page >= totalPages - 1}
          onClick={() => setPage(page + 1)}
          className="btn-next"
        >
          Next
        </button>
        <p className="pages">
          Page {page + 1} of {totalPages}
        </p>
      </div>
    </div>
  );
}
