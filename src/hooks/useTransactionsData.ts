import { useEffect, useMemo, useState } from 'react';
import { dashboardApi } from '../api/services/dashboard';
import type { Transaction } from '../types';

export const useTransactionsData = () => {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let isMounted = true;

        const loadTransactions = async () => {
            try {
                setError(null);
                const response = await dashboardApi.getTransactions({
                    pageSize: 100
                });

                if (!isMounted) {
                    return;
                }

                setTransactions(response.transactions);
            } catch (error) {
                console.error('Failed to load transactions', error);

                if (isMounted) {
                    setError(
                        error instanceof Error
                            ? error.message
                            : 'Failed to load transactions'
                    );
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        loadTransactions();

        return () => {
            isMounted = false;
        };
    }, []);

    const sortedTransactions = useMemo(
        () => transactions
            .map(transaction => ({
                transaction,
                time: new Date(transaction.date).getTime()
            }))
            .sort((a, b) => b.time - a.time)
            .map(({ transaction }) => transaction),
        [transactions]
    );

    return {
        transactions: sortedTransactions,
        loading,
        error
    };
};
