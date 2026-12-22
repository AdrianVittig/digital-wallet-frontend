import type { TransferCategory } from "../utils/enums";

export default function ApproveTransferModal({
  onApprove,
  onCancel,
  amount,
  toIban,
  category,
  description,
  isSending,
}: {
  onApprove: () => void;
  onCancel: () => void;
  amount: number;
  toIban: string;
  category: TransferCategory;
  description: string;
  isSending: boolean;
}) {
  return (
    <div className="modal">
      <div className="modal-header">
        <h3>Transfer Info</h3>
        <p className="modal-amount">{amount.toFixed(2)} EUR</p>
      </div>
      <div className="modal-row">
        <dt>IBAN</dt>
        <dd>{toIban}</dd>
      </div>
      <div className="modal-row">
        <dt>Description</dt>
        <dd>{description}</dd>
      </div>
      <div className="modal-row">
        <dt>Description</dt>
        <dd>{category}</dd>
      </div>
      <div className="modal-actions">
        <button onClick={onCancel}>Cancel</button>
        <button disabled={isSending} onClick={onApprove}>
          Approve
        </button>
      </div>
    </div>
  );
}
