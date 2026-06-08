import { lazy, Suspense } from 'react';
import type { ReactNode } from 'react';
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from 'react-router';
import { isAuthenticated } from '../utils/authSession';

const LoginPage = lazy(() => import('../Pages/LoginPage'));
const DashboardPage = lazy(() => import('../Pages/DashboardPage'));
const TransactionsPage = lazy(() => import('../Pages/TransactionsPage'));
const ProfilePage = lazy(() => import('../Pages/ProfilePage'));

interface ProtectedRouteProps {
    children: ReactNode;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
    if (!isAuthenticated()) {
        return <Navigate to="/login" replace />;
    }

    return <>{children}</>;
};

const AppRouter = () => {
    return (
        <BrowserRouter>
            <Suspense
                fallback={
                    <main className="flex min-h-screen items-center justify-center bg-[#f4f7fb] text-sm text-slate-500">
                        Loading page...
                    </main>
                }
            >
                <Routes>
                    <Route
                        path="/"
                        element={<Navigate to="/login" replace />}
                    />

                    <Route
                        path="/login"
                        element={<LoginPage />}
                    />

                    <Route
                        path="/DashboardPage"
                        element={<Navigate to="/dashboard" replace />}
                    />

                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute>
                                <DashboardPage />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/transactions"
                        element={
                            <ProtectedRoute>
                                <TransactionsPage />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/accounts"
                        element={<Navigate to="/dashboard" replace />}
                    />

                    <Route
                        path="/cards"
                        element={<Navigate to="/dashboard" replace />}
                    />

                    <Route
                        path="/profile"
                        element={
                            <ProtectedRoute>
                                <ProfilePage />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/settings"
                        element={<Navigate to="/dashboard" replace />}
                    />

                </Routes>
            </Suspense>
        </BrowserRouter>
    );
};

export default AppRouter;
