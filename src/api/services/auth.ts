// api/services/auth.ts
import { mockApi } from '../mock-api/mockApi.js';
import type { LoginResponse, RegisterPayload } from '../../types';

export const login = (email: string, password: string) =>
  mockApi.post<LoginResponse>('/api/auth/login', { email, password })

export const register = (data: RegisterPayload) =>
  mockApi.post('/api/auth/register', data)

export const logout = () =>
  mockApi.post('/api/auth/logout')

export const getMe = () =>
  mockApi.get('/api/auth/me')
