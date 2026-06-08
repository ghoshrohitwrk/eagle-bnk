import AppShell from "../../components/AppShell";
import Header from "../../components/Header";
import MonthlyStats from "../../components/Statements/MonthlyStats";
import TransactionsList from "../../components/Transactions/TransactionsList";
import AccountsList from "../../components/Accounts/AccountList";
import { useDashboardData } from "../../hooks/useDashboardData";

const DashboardPage = () => {
    const {
        dashboard,
        accounts,
        transactions,
        // summary,
        error,
        loading
    } = useDashboardData();

    if (loading) {
        return (
            <main className="min-h-screen bg-background px-6 py-10 text-white">
                <div className="mx-auto flex min-h-[70vh] max-w-md items-center justify-center">
                    <div className="text-center" role="status" aria-live="polite">
                        <div
                            className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-accent border-t-transparent"
                            aria-hidden="true"
                        />
                        <p className="text-sm text-text-muted">
                            Loading your dashboard...
                        </p>
                    </div>
                </div>
            </main>
        );
    }

    if (error) {
        return (
            <main className="min-h-screen bg-background px-6 py-10 text-white">
                <div className="mx-auto flex min-h-[70vh] max-w-md items-center justify-center">
                    <div className="rounded-2xl border border-border bg-surface p-5 text-center">
                        <p className="text-sm font-medium text-state-error">
                            {error}
                        </p>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <AppShell>
            <Header
                fullName={dashboard?.user.fullName ?? ''}
                totalBalance={dashboard?.summary.totalBalance ?? 0}
                changePercent={dashboard?.summary.changePercent ?? 0}
                accountCount={accounts.length}
            />

            <section className="grid gap-5 px-5 pb-6 md:px-8">
                <MonthlyStats
                    monthlyDeposits={dashboard?.summary.monthlyDeposits ?? 0}
                    monthlyWithdrawals={dashboard?.summary.monthlyWithdrawals ?? 0}
                />

                <div className="grid gap-5 xl:grid-cols-[1fr_0.78fr]">
                    <TransactionsList
                        transactions={transactions.slice(0, 5)}
                    />

                    <AccountsList
                        accounts={accounts}
                    />
                </div>
            </section>
        </AppShell>
    );
}

export default DashboardPage;
