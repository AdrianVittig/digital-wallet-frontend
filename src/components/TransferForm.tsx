import { useState } from "react";
import { TransferCategory } from "../utils/enums";
import { createTransfer } from "../service/transferService";
import { useAuth } from "../context/useAuth";
import toast from "react-hot-toast";

export default function TransferForm({ onSuccess }: { onSuccess: () => void }) {
  const [toIban, setToIban] = useState<string>("");
  const [amount, setAmount] = useState<number | null>(null);
  const [category, setCategory] = useState<TransferCategory>("FOOD");
  const [description, setDescription] = useState<string>("");

  const context = useAuth();

  return (
    <div className="transfer-form">
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          try {
            if (amount) {
              await createTransfer(context, {
                transferData: {
                  toIban,
                  amount,
                  category,
                  description,
                },
              });
              toast.success("Transfer successfully created");
              onSuccess();
            }
          } catch {
            toast.error("Transfer not sent!");
          }
        }}
      >
        <label htmlFor="toIban">IBAN</label>
        <input
          value={toIban}
          type="text"
          name="toIban"
          id="toIban"
          placeholder="IBAN"
          onChange={(e) => setToIban(e.target.value)}
        />

        <label htmlFor="amount">Amount</label>
        <input
          value={amount ? amount : ""}
          type="number"
          name="amount"
          id="amount"
          placeholder="Amount"
          onChange={(e) => setAmount(Number(e.target.value))}
        />

        <label htmlFor="category">Category</label>
        <select
          name="category"
          id="category"
          onChange={(e) => setCategory(e.target.value as TransferCategory)}
        >
          {TransferCategory.map((tCat) => (
            <option key={tCat} value={tCat}>
              {tCat}
            </option>
          ))}
        </select>

        <label htmlFor="description">Description</label>
        <input
          value={description}
          type="text"
          name="description"
          id="description"
          placeholder="Description"
          onChange={(e) => setDescription(e.target.value)}
        />

        <button type="submit">Send</button>
      </form>
    </div>
  );
}
