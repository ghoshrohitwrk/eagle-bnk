import BalanceCard from './BalanceCard';

interface Props {
    fullName: string;
    totalBalance: number;
    changePercent: number;
    accountCount: number;
}

export default function Header({
    fullName,
    totalBalance,
    changePercent,
    accountCount
}: Props) {
    return (
        <header className="px-5 py-6 md:px-8">
            <div className="mb-6 flex items-center justify-between gap-4">
                <h1 className="text-xl font-semibold text-[#111827]">
                    Dashboard
                </h1>

                <div className="flex items-center gap-4">
                    <button
                        type="button"
                        aria-label="Notifications"
                        className="relative flex h-9 w-9 items-center justify-center rounded-full text-lg text-slate-600 outline-none hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-[#071d3a]/30"
                    >
                        <span aria-hidden="true">🔔</span>
                        <span
                            className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-red-500"
                            aria-hidden="true"
                        />
                    </button>

                    <div className="flex items-center gap-3">
                        <div
                            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e6edf6] text-sm font-semibold text-[#071d3a]"
                            aria-hidden="true"
                        >
                            {fullName
                                .split(' ')
                                .map(name => name[0])
                                .slice(0, 2)
                                .join('')}
                        </div>

                        <span className="hidden text-sm font-medium text-slate-700 sm:inline">
                            {fullName}
                        </span>

                        <span className="text-slate-500" aria-hidden="true">⌄</span>
                    </div>
                </div>
            </div>

            <BalanceCard
                fullName={fullName}
                totalBalance={totalBalance}
                changePercent={changePercent}
                accountCount={accountCount}
            />
        </header>
    );
}
