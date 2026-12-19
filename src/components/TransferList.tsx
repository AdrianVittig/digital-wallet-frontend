import type { TransferResponse } from "../types/Transfer";

export default function TransferList({
  transferList,
}: {
  transferList: TransferResponse[];
}) {
  return (
    <div className="transfers-container">
      <ul className="transfers-list">
        {transferList.map((t) => (
          <li className="transfers-list-li" key={t.id}>
            <p className="transfers-list-li-amount">Amount: {t.amount}</p>
            <p className="transfers-list-li-toIban">To: {t.toIban}</p>
            <p className="transfers-list-li-createdAt">
              Created at: {t.createdAt}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
