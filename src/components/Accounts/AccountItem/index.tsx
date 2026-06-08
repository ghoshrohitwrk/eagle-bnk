import type { Account } from '../../../types';

interface Props {
    account: Account;
}

export default function AccountItem({ account }: Props) {
    const balance = account.currentBalance.toLocaleString('en-GB', {
        style: 'currency',
        currency: account.currency
    });
    const icon = account.type === 'credit' ? '▣' : '▥';

    return (
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 py-3 last:border-0">
            <div className="flex min-w-0 items-center gap-3">
                <div
                    aria-hidden="true"
                    className={
                        account.type === 'credit'
                            ? 'flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-orange-50 text-orange-600'
                            : 'flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-600'
                    }
                >
                    {icon}
                </div>

                <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#111827]">
                        {account.label}
                    </p>

                    <p className="text-xs text-slate-500">
                        {account.accountNumber}
                    </p>
                </div>
            </div>

            <div className="shrink-0 text-right">
                <p
                    className={
                        account.currentBalance < 0
                            ? 'text-sm font-bold text-[#111827]'
                            : 'text-sm font-bold text-[#111827]'
                    }
                >
                    {balance}
                </p>

                <p className="text-xs capitalize text-slate-500">
                    {account.type === 'credit' ? 'Credit Card' : 'Savings'}
                </p>
            </div>
        </div>
    );
}
