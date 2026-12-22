import { useState } from "react";
import { TransferCategory } from "../utils/enums";
import { createTransfer } from "../service/transferService";
import { useAuth } from "../context/useAuth";
import toast from "react-hot-toast";
import ApproveTransferModal from "./ApproveTransferModal";

export default function TransferForm({ onSuccess }: { onSuccess: () => void }) {
  const [toIban, setToIban] = useState<string>("");
  const [amount, setAmount] = useState<number | null>(null);
  const [category, setCategory] = useState<TransferCategory>("FOOD");
  const [showModal, setShowModal] = useState(false);
  const [description, setDescription] = useState<string>("");
  const [isSending, setIsSending] = useState(false);

  const context = useAuth();

  async function sendTransfer() {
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
  }

  return (
    <div className="transfer-form">
      {showModal && (
        <div className="modal-overlay">
          <ApproveTransferModal
            onCancel={() => {
              setShowModal(false);
              toast.error("Transfer was not sent!");
            }}
            onApprove={async () => {
              await sendTransfer();
              setShowModal(false);
              setIsSending(true);
            }}
            amount={amount !== null ? amount : 0}
            toIban={toIban}
            category={category}
            description={description}
            isSending={isSending}
          />
        </div>
      )}
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setShowModal(true);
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
