interface Props {
    fullName: string;
    totalBalance: number;
    changePercent: number;
    accountCount: number;
}

export default function BalanceCard({
    totalBalance,
    changePercent,
    accountCount
}: Props) {
    const formattedBalance = totalBalance.toLocaleString('en-GB', {
        style: 'currency',
        currency: 'GBP'
    });

    return (
        <div className="rounded-lg border border-[#d9e1ec] bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="text-xs font-medium text-slate-600">
                        Total Balance
                    </p>

                    <p className="mt-3 text-3xl font-bold tracking-tight text-[#111827]">
                        {formattedBalance}
                    </p>
                </div>

                <div className="flex h-8 w-8 items-center justify-center rounded border border-slate-200 text-slate-500">
                    ▣
                </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-4">
                <p
                    className={
                        changePercent >= 0
                            ? 'text-sm font-medium text-green-600'
                            : 'text-sm font-medium text-red-600'
                    }
                >
                    {changePercent >= 0 ? '+' : ''}
                    {changePercent}% this month
                </p>

                <p className="text-sm font-medium text-slate-600">
                    {accountCount} Accounts
                </p>
            </div>
        </div>
    );
}
