# Eagle Bank

Eagle Bank is a React, TypeScript, Vite, and Tailwind CSS mock banking app. It includes login, dashboard, transactions, and profile pages backed by a local mock API and JSON data.

## Requirements

- Node.js `20.19.0`
- npm `10.8.2` or compatible

If you use `nvm`, run:

```sh
nvm use 20.19.0
```

## Getting Started

Install dependencies:

```sh
npm install
```

Start the local dev server:

```sh
npm run dev
```

Open:

```text
http://127.0.0.1:5173/
```

## Mock Login

Use the default mock credentials:

```text
Email: james.hartley@example.com
Password: Password123!
```

After login, the app saves the mock token, user, and expiry time to `localStorage`, then routes to `/dashboard`.

## Available Routes

- `/login` - Login page
- `/dashboard` - Dashboard summary
- `/transactions` - Transactions list with month tabs
- `/profile` - Profile details

## Scripts

Run the dev server:

```sh
npm run dev
```

Lint the project:

```sh
npm run lint
```

Build the project:

```sh
npm run build
```

Preview a production build:

```sh
npm run preview
```

## Architecture

### App Structure

```mermaid
flowchart LR
    Browser[Browser] --> Vite[Vite React App]
    Vite --> Main[src/main.tsx]
    Main --> App[src/App.tsx]
    App --> Router[AppRouter]

    Router --> Login[LoginPage /login]
    Router --> Dashboard[DashboardPage /dashboard]
    Router --> Transactions[TransactionsPage /transactions]
    Router --> Profile[ProfilePage /profile]

    Dashboard --> Shell[AppShell]
    Transactions --> Shell
    Profile --> Shell

    Shell --> Sidebar[Sidebar Navigation]
    Shell --> Content[Page Content]

    Dashboard --> DashboardHook[useDashboardData]
    Transactions --> TransactionsHook[useTransactionsData]
    Profile --> ProfileHook[useProfileData]

    DashboardHook --> DashboardService[dashboardApi]
    TransactionsHook --> DashboardService
    ProfileHook --> DashboardService

    Login --> AuthService[auth service]

    AuthService --> MockApi[mockApi.js]
    DashboardService --> MockApi

    MockApi --> AuthJson[auth.json]
    MockApi --> DashboardJson[dashboard.json]
    MockApi --> AccountsJson[accounts.json]
    MockApi --> TransactionsJson[transactions.json]
    MockApi --> ProfileJson[profile.json]
    MockApi --> ErrorsJson[errors.json]
```

### Login And Data Flow

```mermaid
sequenceDiagram
    actor User
    participant LoginPage
    participant AuthService as auth.ts
    participant MockApi as mockApi.js
    participant Storage as localStorage
    participant Router as AppRouter
    participant DashboardPage
    participant Hook as useDashboardData
    participant DashboardApi as dashboardApi

    User->>LoginPage: Enter credentials
    LoginPage->>AuthService: login(email, password)
    AuthService->>MockApi: POST /api/auth/login
    MockApi-->>AuthService: token + user
    AuthService-->>LoginPage: Login response
    LoginPage->>Storage: Save token + user
    LoginPage->>Router: navigate('/dashboard')
    Router->>DashboardPage: Render dashboard route
    DashboardPage->>Hook: Load dashboard data
    Hook->>DashboardApi: getDashboard/getProfile/getTransactions/getAccounts
    DashboardApi->>Storage: Restore mock session if needed
    DashboardApi->>MockApi: GET protected mock endpoints
    MockApi-->>DashboardApi: Dashboard data
    DashboardApi-->>Hook: Typed data
    Hook-->>DashboardPage: Render dashboard UI
```

## Main Responsibilities

- `AppRouter` owns route definitions and redirects.
- `AppShell` owns the shared authenticated layout and sidebar navigation.
- Page components own page-level layout and compose feature components.
- Hooks own loading and error state for each page.
- `dashboardApi` and `auth.ts` are the service layer.
- `mockApi.js` simulates backend routes, auth state, latency, filtering, and errors.
- JSON files in `src/api/mock-api/data` act as the mock database.
