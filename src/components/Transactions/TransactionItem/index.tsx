import type { Transaction } from '../../../types';

interface Props {
    transaction: Transaction;
}

const TransactionItem = ({ transaction }: Props) => {
    const isCredit = transaction.amount > 0;
    const icon = transaction.type === 'deposit'
        ? '♙'
        : transaction.type === 'transfer'
            ? '⇄'
            : '■';

    return (
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 py-3 last:border-0">
            <div className="flex min-w-0 items-center gap-3">
                <div
                    aria-hidden="true"
                    className={
                        isCredit
                            ? 'flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-green-50 text-green-600'
                            : transaction.type === 'transfer'
                                ? 'flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-600'
                                : 'flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-orange-50 text-orange-600'
                    }
                >
                    {icon}
                </div>

                <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#111827]">
                        {transaction.description}
                    </p>

                    <p className="text-xs capitalize text-slate-500">
                        {transaction.category ?? transaction.type}
                    </p>
                </div>
            </div>

            <div className="shrink-0 text-right">
                <p
                    className={`text-sm font-bold ${
                        isCredit
                            ? 'text-green-600'
                            : 'text-[#111827]'
                    }`}
                >
                    {transaction.amount.toLocaleString('en-GB', {
                        style: 'currency',
                        currency: 'GBP'
                    })}
                </p>

                <p className="text-xs text-slate-500">
                    {new Date(
                        transaction.date
                    ).toLocaleDateString('en-GB')}
                </p>
            </div>
        </div>
    );
}

export default TransactionItem;
