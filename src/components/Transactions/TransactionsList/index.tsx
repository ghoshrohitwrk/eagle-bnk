
import TransactionItem from "../TransactionItem";
import type { Transaction } from "../../../types";

interface Props {
    transactions: Transaction[];
}

const TransactionsList = ({
    transactions
}: Props) => {
    return (
        <section className="rounded-lg border border-[#d9e1ec] bg-white p-4 shadow-sm">
            <div className="mb-2 flex items-center justify-between">
                <h2 className="text-sm font-semibold text-[#111827]">
                    Recent Transactions
                </h2>

                <button
                    type="button"
                    className="text-xs font-medium text-blue-600 outline-none hover:text-blue-700 focus-visible:ring-2 focus-visible:ring-blue-500/30"
                >
                    View all
                </button>
            </div>

            {transactions.map(transaction => (
                <TransactionItem
                    key={transaction.id}
                    transaction={transaction}
                />
            ))}
        </section>
    );
}

export default TransactionsList;
