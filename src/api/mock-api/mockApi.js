/**
 * Eagle Bank – Mock API
 *
 * Usage:
 *   import { mockApi } from './mock-api/mockApi';
 *   const data = await mockApi.get('/api/dashboard');
 *
 * All calls return a Promise to simulate real async behaviour.
 * Pass `{ simulateError: true }` as a second argument to trigger
 * a 500 error on any endpoint (useful for testing error states).
 */

import authData from './data/auth.json';
import dashboardData from './data/dashboard.json';
import accountsData from './data/accounts.json';
import transactionsData from './data/transactions.json';
import profileData from './data/profile.json';
import errorsData from './data/errors.json';

// Simulate realistic network latency (ms)
const SIMULATED_DELAY_MIN = 300;
const SIMULATED_DELAY_MAX = 800;

function simulateDelay() {
  const ms =
    Math.floor(Math.random() * (SIMULATED_DELAY_MAX - SIMULATED_DELAY_MIN + 1)) +
    SIMULATED_DELAY_MIN;
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// In-memory session store (resets on page refresh, like a real session)
let currentUser = null;
let isAuthenticated = false;

// In-memory profile store (supports PUT /api/profile updates)
let profileStore = { ...profileData['GET /api/profile'].data };

// In-memory auth helpers
function createSession(user) {
  currentUser = { ...user };
  isAuthenticated = true;
}

function clearSession() {
  currentUser = null;
  isAuthenticated = false;
}

function requireAuth() {
  if (!isAuthenticated || !currentUser) {
    return authData.responses['GET /api/auth/me'].unauthorized;
  }
  return null;
}

// --- Route handlers ---

const handlers = {
  // AUTH
  async 'POST /api/auth/login'(body) {
    const users = authData.users;
    const match = users.find(
      (u) => u.email === body?.email && u.password === body?.password
    );
    if (!match) {
      return authData.responses['POST /api/auth/login'].invalidCredentials;
    }
    createSession(match);
    return authData.responses['POST /api/auth/login'].success;
  },

  async 'POST /api/auth/register'(body) {
    const exists = authData.users.find((u) => u.email === body?.email);
    if (exists) {
      return authData.responses['POST /api/auth/register'].emailTaken;
    }
    // Simulate registration (does not persist between refreshes)
    createSession(authData.users[0]);
    return authData.responses['POST /api/auth/register'].success;
  },

  async 'POST /api/auth/logout'() {
    clearSession();
    return authData.responses['POST /api/auth/logout'].success;
  },

  async 'GET /api/auth/me'() {
    const authError = requireAuth();
    if (authError) return authError;
    return authData.responses['GET /api/auth/me'].success;
  },

  // DASHBOARD
  async 'GET /api/dashboard'() {
    const authError = requireAuth();
    if (authError) return authError;
    return dashboardData['GET /api/dashboard'];
  },

  // ACCOUNTS
  async 'GET /api/accounts'() {
    const authError = requireAuth();
    if (authError) return authError;
    return accountsData['GET /api/accounts'];
  },

  async 'GET /api/accounts/:id'(_, params) {
    const authError = requireAuth();
    if (authError) return authError;
    const account = accountsData['GET /api/accounts/:id'][params.id];
    return account ?? accountsData['GET /api/accounts/:id'].notFound;
  },

  // TRANSACTIONS
  async 'GET /api/transactions'(_, params) {
    const authError = requireAuth();
    if (authError) return authError;

    let { transactions } = transactionsData['GET /api/transactions'].data;
    const { page = 1, pageSize = 10, sortBy, sortOrder, dateFrom, dateTo, type, accountId } =
      params ?? {};

    // Filter by accountId
    if (accountId) {
      transactions = transactions.filter((t) => t.accountId === accountId);
    }

    // Filter by type
    if (type) {
      transactions = transactions.filter((t) => t.type === type);
    }

    // Filter by date range
    if (dateFrom) {
      transactions = transactions.filter((t) => new Date(t.date) >= new Date(dateFrom));
    }
    if (dateTo) {
      transactions = transactions.filter((t) => new Date(t.date) <= new Date(dateTo));
    }

    // Sort
    if (sortBy === 'amount') {
      transactions = [...transactions].sort((a, b) =>
        sortOrder === 'asc' ? a.amount - b.amount : b.amount - a.amount
      );
    } else if (sortBy === 'date') {
      transactions = [...transactions].sort((a, b) =>
        sortOrder === 'asc'
          ? new Date(a.date) - new Date(b.date)
          : new Date(b.date) - new Date(a.date)
      );
    }

    // Paginate
    const totalItems = transactions.length;
    const totalPages = Math.ceil(totalItems / pageSize);
    const currentPage = Number(page);
    const start = (currentPage - 1) * pageSize;
    const paginated = transactions.slice(start, start + Number(pageSize));

    return {
      status: 200,
      data: {
        transactions: paginated,
        pagination: {
          page: currentPage,
          pageSize: Number(pageSize),
          totalItems,
          totalPages,
          hasNextPage: currentPage < totalPages,
          hasPrevPage: currentPage > 1,
        },
      },
    };
  },

  async 'GET /api/transactions/:id'(_, params) {
    const authError = requireAuth();
    if (authError) return authError;
    const txn = transactionsData['GET /api/transactions/:id'][params.id];
    return txn ?? transactionsData['GET /api/transactions/:id'].notFound;
  },

  // PROFILE
  async 'GET /api/profile'() {
    const authError = requireAuth();
    if (authError) return authError;
    return { status: 200, data: profileStore };
  },

  async 'PUT /api/profile'(body) {
    const authError = requireAuth();
    if (authError) return authError;

    // Basic validation example
    if (body?.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
      return profileData['PUT /api/profile'].validationError;
    }

    // Merge update into in-memory store
    profileStore = {
      ...profileStore,
      ...body,
      updatedAt: new Date().toISOString(),
    };

    return {
      ...profileData['PUT /api/profile'].success,
      data: profileStore,
    };
  },
};

// --- Route matcher ---

function matchRoute(method, path) {
  // Exact match first
  const key = `${method} ${path}`;
  if (handlers[key]) return { handler: handlers[key], params: {} };

  // Parameterised match (e.g. /api/accounts/:id)
  for (const handlerKey of Object.keys(handlers)) {
    const [hMethod, hPath] = handlerKey.split(' ');
    if (hMethod !== method) continue;

    const handlerParts = hPath.split('/');
    const requestParts = path.split('/');
    if (handlerParts.length !== requestParts.length) continue;

    const params = {};
    const matched = handlerParts.every((part, i) => {
      if (part.startsWith(':')) {
        params[part.slice(1)] = requestParts[i];
        return true;
      }
      return part === requestParts[i];
    });

    if (matched) return { handler: handlers[handlerKey], params };
  }

  return null;
}

// --- Public API ---

async function request(method, path, bodyOrParams, options = {}) {
  await simulateDelay();

  if (options.simulateError) {
    return errorsData.errors['500'];
  }

  const match = matchRoute(method, path);

  if (!match) {
    return errorsData.errors['404'];
  }

  try {
    const result = await match.handler(bodyOrParams, match.params);
    return result;
  } catch (err) {
    console.error('[mockApi] Handler error:', err);
    return errorsData.errors['500'];
  }
}

export const mockApi = {
  get: (path, params, options) => request('GET', path, params, options),
  post: (path, body, options) => request('POST', path, body, options),
  put: (path, body, options) => request('PUT', path, body, options),
  delete: (path, params, options) => request('DELETE', path, params, options),

  // Expose session helpers for test setup
  _setAuthenticated: (user) => createSession(user ?? authData.users[0]),
  _clearSession: () => clearSession(),
  _isAuthenticated: () => isAuthenticated,
};

export { errorsData as errorResponses };
