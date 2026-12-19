import { useState } from "react";
import { TransferCategory } from "../utils/enums";
import type { TransferFilters } from "../types/Transfer";

const initDraft = {
  minAmount: Number(""),
  maxAmount: Number(""),
  fromDate: "",
  toDate: "",
  category: "" as TransferCategory,
};

export default function TransferFiltersForm({
  setFilters,
}: {
  setFilters: (filters: TransferFilters) => void;
}) {
  const [draft, setDraft] = useState<TransferFilters>(initDraft);

  return (
    <div className="filters-form">
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setFilters(draft);
        }}
      >
        <label htmlFor="min-amount">Min amount</label>
        <input
          value={draft.minAmount ? draft.minAmount : ""}
          type="number"
          name="min-amount"
          id="min-amount"
          onChange={(e) =>
            setDraft({ ...draft, minAmount: Number(e.target.value) })
          }
        />

        <label htmlFor="max-amount">Max amount</label>
        <input
          value={draft.maxAmount ? draft.maxAmount : ""}
          type="number"
          name="max-amount"
          id="max-amount"
          onChange={(e) =>
            setDraft({ ...draft, maxAmount: Number(e.target.value) })
          }
        />

        <label htmlFor="from-date">From Date</label>
        <input
          value={draft.fromDate ? draft.fromDate : ""}
          type="date"
          name="from-date"
          id="from-date"
          onChange={(e) => setDraft({ ...draft, fromDate: e.target.value })}
        />

        <label htmlFor="to-date">To Date</label>
        <input
          value={draft.toDate ? draft.toDate : ""}
          type="date"
          name="to-date"
          id="to-date"
          onChange={(e) => setDraft({ ...draft, toDate: e.target.value })}
        />

        <label htmlFor="category">Category</label>
        <select
          value={draft.category}
          name="category"
          id="category"
          onChange={(e) =>
            setDraft({ ...draft, category: e.target.value as TransferCategory })
          }
        >
          <option value="">All</option>
          {TransferCategory.map((tCat) => (
            <option key={tCat} value={tCat}>
              {tCat}
            </option>
          ))}
        </select>

        <button type="submit">Apply filters</button>
        <button
          type="button"
          onClick={() => {
            setFilters({});
            setDraft(initDraft);
          }}
        >
          Reset
        </button>
      </form>
    </div>
  );
}
