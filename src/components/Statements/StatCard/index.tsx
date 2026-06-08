interface Props {
    label: string;
    value: number;
    changePercent: number;
    trend: 'up' | 'down';
    currency?: string;
}

const StatCard = ({
    label,
    value,
    changePercent,
    trend,
    currency = 'GBP'
}: Props) => {
    const formattedValue = value.toLocaleString('en-GB', {
        style: 'currency',
        currency
    });

    return (
        <div className="rounded-lg border border-[#d9e1ec] bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-600">
                {label}
            </p>

            <p className="mt-4 text-2xl font-bold tracking-tight text-[#111827]">
                {formattedValue}
            </p>

            <p
                className={
                    trend === 'up'
                        ? 'mt-3 text-sm font-medium text-green-600'
                        : 'mt-3 text-sm font-medium text-red-600'
                }
            >
                {trend === 'up' ? '↑' : '↓'} {Math.abs(changePercent)}%
            </p>
        </div>
    );
}

export default StatCard;
