import { useEffect, useState } from 'react';
import { dashboardApi } from '../api/services/dashboard';
import type {
    Account,
    DashboardData,
    Transaction
} from '../types';

export const useDashboardData = () => {
    const [dashboard, setDashboard] = useState<DashboardData | null>(null);
    const [accounts, setAccounts] = useState<Account[]>([]);
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let isMounted = true;
        const loadingTimeout = window.setTimeout(() => {
            if (!isMounted) {
                return;
            }

            setError('Dashboard data is taking too long to load.');
            setLoading(false);
        }, 5000);

        const loadDashboard = async () => {
            try {
                setError(null);

                const [
                    dashboardRes,
                    transactionsRes,
                    accountsRes
                ] = await Promise.all([
                    dashboardApi.getDashboard(),
                    dashboardApi.getTransactions(),
                    dashboardApi.getAccounts()
                ]);

                if (!isMounted) {
                    return;
                }

                window.clearTimeout(loadingTimeout);
                setError(null);
                setDashboard(dashboardRes);
                setTransactions(transactionsRes.transactions);
                setAccounts(accountsRes.accounts);
            } catch (error) {
                console.error('Failed to load dashboard data', error);
                if (isMounted) {
                    window.clearTimeout(loadingTimeout);
                    setError(
                        error instanceof Error
                            ? error.message
                            : 'Failed to load dashboard data'
                    );
                }
            }
            finally {
                if (isMounted) {
                    window.clearTimeout(loadingTimeout);
                    setLoading(false);
                }
            }
        };

        loadDashboard();

        return () => {
            isMounted = false;
            window.clearTimeout(loadingTimeout);
        };
    }, []);

    return {
        dashboard,
        accounts,
        transactions,
        summary: dashboard?.summary ?? null,
        error,
        loading
    };
};
