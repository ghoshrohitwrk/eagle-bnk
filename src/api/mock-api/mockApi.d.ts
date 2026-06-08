import type { ApiError, ApiSuccess, User } from '../../types';

type MockApiResponse<T> = Promise<ApiSuccess<T> | ApiError>;

export const mockApi: {
    get: <T = unknown>(
        path: string,
        params?: Record<string, unknown>,
        options?: Record<string, unknown>
    ) => MockApiResponse<T>;
    post: <T = unknown>(
        path: string,
        body?: object,
        options?: Record<string, unknown>
    ) => MockApiResponse<T>;
    put: <T = unknown>(
        path: string,
        body?: object,
        options?: Record<string, unknown>
    ) => MockApiResponse<T>;
    delete: <T = unknown>(
        path: string,
        params?: Record<string, unknown>,
        options?: Record<string, unknown>
    ) => MockApiResponse<T>;
    _setAuthenticated: (user?: User) => void;
    _clearSession: () => void;
    _isAuthenticated: () => boolean;
};

export const errorResponses: Record<string, ApiError>;
