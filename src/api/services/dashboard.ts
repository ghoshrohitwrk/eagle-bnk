import { mockApi } from '../mock-api/mockApi.js';
import type {
    AccountsResponse,
    ApiError,
    ApiSuccess,
    DashboardData,
    Profile,
    TransactionsResponse
} from '../../types';
import { clearSession, getValidSession } from '../../utils/authSession';

class DashboardApi {
    async getDashboard(): Promise<DashboardData> {
        return this.getData<DashboardData>('/api/dashboard');
    }

    async getAccounts(): Promise<AccountsResponse> {
        return this.getData<AccountsResponse>('/api/accounts');
    }

    async getTransactions(
        params?: Record<string, unknown>
    ): Promise<TransactionsResponse> {
        return this.getData<TransactionsResponse>('/api/transactions', params);
    }

    async getProfile(): Promise<Profile> {
        return this.getData<Profile>('/api/profile');
    }

    private async getData<T>(
        path: string,
        params?: Record<string, unknown>
    ): Promise<T> {
        this.restoreMockSession();

        const response = await mockApi.get<T>(path, params);

        if (response.status !== 200) {
            const errorResponse = response as ApiError;

            throw new Error(
                errorResponse.error?.message ?? `Failed to load ${path}`
            );
        }

        return (response as ApiSuccess<T>).data;
    }

    private restoreMockSession() {
        if (mockApi._isAuthenticated() || typeof localStorage === 'undefined') {
            return;
        }

        const session = getValidSession();

        if (!session) {
            return;
        }

        try {
            mockApi._setAuthenticated(session.user);
        } catch {
            clearSession();
        }
    }
}

export const dashboardApi = new DashboardApi();
