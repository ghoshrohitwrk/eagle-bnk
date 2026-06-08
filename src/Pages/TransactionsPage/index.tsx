import { useMemo, useState } from 'react';
import AppShell from '../../components/AppShell';
import TransactionItem from '../../components/Transactions/TransactionItem';
import { useTransactionsData } from '../../hooks/useTransactionsData';
import type { Transaction } from '../../types';

const monthFormatter = new Intl.DateTimeFormat('en-GB', {
    month: 'long',
    year: 'numeric'
});

const formatCurrency = (value: number) => value.toLocaleString('en-GB', {
    style: 'currency',
    currency: 'GBP'
});

const getMonthKey = (transaction: Transaction) => {
    const date = new Date(transaction.date);

    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
};

const getMonthLabel = (monthKey: string) => {
    const [year, month] = monthKey.split('-').map(Number);

    return monthFormatter.format(new Date(year, month - 1));
};

export default function TransactionsPage() {
    const { transactions, loading, error } = useTransactionsData();
    const [activeMonth, setActiveMonth] = useState<string | null>(null);

    const monthGroups = useMemo(() => {
        const groups = transactions.reduce<Record<string, Transaction[]>>(
            (acc, transaction) => {
                const monthKey = getMonthKey(transaction);

                acc[monthKey] = acc[monthKey] ?? [];
                acc[monthKey].push(transaction);

                return acc;
            },
            {}
        );

        return Object.entries(groups).sort(([a], [b]) => b.localeCompare(a));
    }, [transactions]);

    const selectedMonth = activeMonth ?? monthGroups[0]?.[0] ?? '';
    const selectedTransactions = monthGroups.find(
        ([month]) => month === selectedMonth
    )?.[1] ?? [];

    const deposits = selectedTransactions
        .filter(transaction => transaction.amount > 0)
        .reduce((sum, transaction) => sum + transaction.amount, 0);

    const withdrawals = selectedTransactions
        .filter(transaction => transaction.amount < 0)
        .reduce((sum, transaction) => sum + Math.abs(transaction.amount), 0);

    if (loading) {
        return (
            <AppShell>
                <div className="flex min-h-[70vh] items-center justify-center">
                    <div className="text-center" role="status" aria-live="polite">
                        <div
                            className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-[#071d3a] border-t-transparent"
                            aria-hidden="true"
                        />
                        <p className="text-sm text-slate-500">
                            Loading transactions...
                        </p>
                    </div>
                </div>
            </AppShell>
        );
    }

    if (error) {
        return (
            <AppShell>
                <div className="flex min-h-[70vh] items-center justify-center px-5">
                    <div className="rounded-lg border border-red-100 bg-white p-5 text-sm font-medium text-red-600 shadow-sm">
                        {error}
                    </div>
                </div>
            </AppShell>
        );
    }

    return (
        <AppShell>
            <header className="px-5 py-6 md:px-8">
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <div>
                        <h1 className="text-xl font-semibold text-[#111827]">
                            Transactions
                        </h1>
                        <p className="mt-1 text-sm text-slate-500">
                            Review activity by month
                        </p>
                    </div>

                    <div className="rounded-md border border-[#d9e1ec] bg-white px-4 py-3 text-sm font-medium text-slate-600 shadow-sm">
                        {selectedTransactions.length} transactions
                    </div>
                </div>
            </header>

            <section className="px-5 pb-6 md:px-8">
                <div className="mb-5 overflow-x-auto">
                    <div
                        className="flex min-w-max gap-2"
                        role="tablist"
                        aria-label="Transaction months"
                    >
                        {monthGroups.map(([month, monthTransactions]) => (
                            <button
                                key={month}
                                id={`month-tab-${month}`}
                                type="button"
                                role="tab"
                                aria-selected={month === selectedMonth}
                                aria-controls={`month-panel-${month}`}
                                onClick={() => setActiveMonth(month)}
                                className={
                                    month === selectedMonth
                                        ? 'rounded-md bg-[#071d3a] px-4 py-2 text-sm font-semibold text-white shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-[#071d3a]/30'
                                        : 'rounded-md border border-[#d9e1ec] bg-white px-4 py-2 text-sm font-medium text-slate-600 outline-none hover:border-[#071d3a]/30 hover:text-[#071d3a] focus-visible:ring-2 focus-visible:ring-[#071d3a]/30'
                                }
                            >
                                {getMonthLabel(month)}
                                <span className="ml-2 text-xs opacity-70" aria-label={`${monthTransactions.length} transactions`}>
                                    {monthTransactions.length}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="mb-5 grid gap-4 md:grid-cols-3">
                    <div className="rounded-lg border border-[#d9e1ec] bg-white p-5 shadow-sm">
                        <p className="text-sm font-medium text-slate-600">
                            Month
                        </p>
                        <p className="mt-3 text-2xl font-bold text-[#111827]">
                            {selectedMonth ? getMonthLabel(selectedMonth) : 'No activity'}
                        </p>
                    </div>

                    <div className="rounded-lg border border-[#d9e1ec] bg-white p-5 shadow-sm">
                        <p className="text-sm font-medium text-slate-600">
                            Deposits
                        </p>
                        <p className="mt-3 text-2xl font-bold text-green-600">
                            {formatCurrency(deposits)}
                        </p>
                    </div>

                    <div className="rounded-lg border border-[#d9e1ec] bg-white p-5 shadow-sm">
                        <p className="text-sm font-medium text-slate-600">
                            Withdrawals
                        </p>
                        <p className="mt-3 text-2xl font-bold text-red-600">
                            {formatCurrency(withdrawals)}
                        </p>
                    </div>
                </div>

                <section
                    id={`month-panel-${selectedMonth}`}
                    role="tabpanel"
                    aria-labelledby={`month-tab-${selectedMonth}`}
                    className="rounded-lg border border-[#d9e1ec] bg-white p-4 shadow-sm"
                >
                    <div className="mb-2 flex items-center justify-between">
                        <h2 className="text-sm font-semibold text-[#111827]">
                            {selectedMonth ? getMonthLabel(selectedMonth) : 'Transactions'}
                        </h2>
                        <span className="text-xs font-medium text-slate-500">
                            Newest first
                        </span>
                    </div>

                    {selectedTransactions.length > 0 ? (
                        selectedTransactions.map(transaction => (
                            <TransactionItem
                                key={transaction.id}
                                transaction={transaction}
                            />
                        ))
                    ) : (
                        <div className="py-12 text-center text-sm text-slate-500">
                            No transactions for this month.
                        </div>
                    )}
                </section>
            </section>
        </AppShell>
    );
}
