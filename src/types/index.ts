export interface User {
    id: string;
    email?: string;
    firstName?: string;
    lastName?: string;
    fullName: string;
    phone?: string;
    avatar: string | null;
}

export interface LoginResponse {
    token: string;
    expiresIn: number;
    user: User;
}

export interface RegisterPayload {
    email: string;
    password: string;
    firstName?: string;
    lastName?: string;
}

export interface Account {
    id: string;
    userId: string;
    type: 'savings' | 'credit';
    label: string;
    accountNumber: string;
    sortCode: string | null;
    availableBalance: number;
    currentBalance: number;
    creditLimit?: number;
    currency: 'GBP';
    status: 'active' | 'frozen';
    interestRate: number;
    openedAt: string;
}

export interface Transaction {
    id: string;
    accountId: string;
    date: string;
    description: string;
    merchant?: string | null;
    category?: string;
    type: 'deposit' | 'withdrawal' | 'transfer';
    amount: number;
    currency: 'GBP';
    status: 'completed' | 'pending' | 'failed';
    reference?: string;
    toAccountId?: string;
}

export interface DashboardSummary {
    totalBalance: number;
    currency: 'GBP';
    monthlyDeposits: number;
    monthlyWithdrawals: number;
    netChange: number;
    changePercent: number;
}

export interface DashboardCard {
    label: string;
    value: number;
    currency: 'GBP';
    trend: 'up' | 'down';
    changePercent: number;
}

export interface QuickAction {
    id: string;
    label: string;
    icon: string;
}

export interface DashboardData {
    user: User;
    summary: DashboardSummary;
    cards: DashboardCard[];
    recentTransactions: Transaction[];
    quickActions: QuickAction[];
}

export interface AccountsResponse {
    accounts: Account[];
    totalAssets: number;
    totalLiabilities: number;
}

export interface TransactionsResponse {
    transactions: Transaction[];
    pagination: Pagination;
}

export interface Pagination {
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
}

export interface ApiSuccess<T> {
    status: number;
    data: T;
    message?: string;
}

export interface ApiError {
    status: number;
    error: {
        code: string;
        message: string;
        fields?: Record<string, string>;
        retryAfter?: number;
    };
}

export interface Address {
    line1: string;
    line2?: string;
    city: string;
    postcode: string;
    country: string;
}

export interface ProfilePreferences {
    notifications: boolean;
    marketingEmails: boolean;
    twoFactorEnabled: boolean;
}

export interface Profile {
    id: string;
    firstName: string;
    lastName: string;
    fullName: string;
    email: string;
    phone: string;
    address?: Address;
    avatar: string | null;
    preferences?: ProfilePreferences;
    createdAt: string;
    updatedAt: string;
}
