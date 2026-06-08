import StatCard from '../StatCard';

interface Props {
    monthlyDeposits: number;
    monthlyWithdrawals: number;
}

const MonthlyStats = ({
    monthlyDeposits,
    monthlyWithdrawals
}: Props) => {
    return (
        <div>
            <h2 className="mb-3 text-sm font-semibold text-[#111827]">
                This month
            </h2>

            <div className="grid gap-4 md:grid-cols-2">
                <StatCard
                    label="Deposits"
                    value={monthlyDeposits}
                    changePercent={3.2}
                    trend="up"
                />

                <StatCard
                    label="Withdrawals"
                    value={monthlyWithdrawals}
                    changePercent={5.1}
                    trend="down"
                />
            </div>
        </div>
    );
}

export default MonthlyStats;
