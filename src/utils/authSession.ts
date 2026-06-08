import type { LoginResponse, User } from '../types';

const TOKEN_KEY = 'token';
const USER_KEY = 'user';
const EXPIRES_AT_KEY = 'expiresAt';

export const saveSession = ({ token, user, expiresIn }: LoginResponse) => {
    const expiresAt = Date.now() + expiresIn * 1000;

    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    localStorage.setItem(EXPIRES_AT_KEY, String(expiresAt));
};

export const clearSession = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(EXPIRES_AT_KEY);
};

export const getValidSession = (): { token: string; user: User } | null => {
    const token = localStorage.getItem(TOKEN_KEY);
    const userJson = localStorage.getItem(USER_KEY);
    const expiresAt = Number(localStorage.getItem(EXPIRES_AT_KEY));

    if (!token || !userJson || !expiresAt || Date.now() >= expiresAt) {
        clearSession();
        return null;
    }

    try {
        return {
            token,
            user: JSON.parse(userJson) as User
        };
    } catch {
        clearSession();
        return null;
    }
};

export const isAuthenticated = () => getValidSession() !== null;
