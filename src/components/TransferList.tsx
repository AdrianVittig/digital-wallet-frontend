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
    </div>
  );
}
