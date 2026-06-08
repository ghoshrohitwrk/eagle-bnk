import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { login as loginApi } from '../../api/services/auth';
import { saveSession } from '../../utils/authSession';

const LoginPage = () => {
    const [email, setEmail] = useState('james.hartley@example.com');
    const [password, setPassword] = useState('Password123!');

    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const res = await loginApi(email, password);

            console.log('LOGIN RES:', res);

            if (res.status === 200 && 'data' in res) {
                saveSession(res.data);

                navigate('/dashboard');
                return;
            }

            alert('error' in res ? res.error.message : 'Login failed');
        } catch (err) {
            console.error(err);
            alert('Login failed');
        }
    };

    return (
        <main className="min-h-screen bg-[#f4f7fb] p-4 text-[#111827] md:p-8">
            <div className="mx-auto min-h-[calc(100vh-4rem)] max-w-5xl overflow-hidden rounded-lg border border-[#d9e1ec] bg-white shadow-xl shadow-slate-200/70">
                <div className="flex h-10 items-center gap-2 bg-[#111d36] px-4">
                    <span className="h-3 w-3 rounded-full bg-[#ff5f57]" aria-hidden="true" />
                    <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" aria-hidden="true" />
                    <span className="h-3 w-3 rounded-full bg-[#28c840]" aria-hidden="true" />

                    <div className="ml-3 flex h-7 flex-1 items-center rounded-md bg-white/10 px-3 text-xs text-white/70">
                        http://localhost:5173/login
                    </div>
                </div>

                <div className="flex min-h-[calc(100vh-6.5rem)] items-center justify-center px-5 py-12">
                    <div className="w-full max-w-md">
                        <div className="mb-8 text-center">
                            <div className="mb-3 text-5xl text-accent" aria-hidden="true">
                                🦅
                            </div>

                            <h1 className="text-2xl font-bold tracking-wide text-[#111827]">
                                EAGLE BANK
                            </h1>

                            <p className="mt-3 text-sm text-slate-600">
                                Welcome back! Please sign in to your account
                            </p>
                        </div>

                        <form
                            onSubmit={handleSubmit}
                            className="rounded-md border border-[#d9e1ec] bg-white p-6 shadow-sm"
                        >
                            <div>
                                <label
                                    htmlFor="email"
                                    className="text-sm font-medium text-slate-700"
                                >
                                    Email
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="mt-2 w-full rounded-md border border-[#d9e1ec] bg-white px-4 py-3 text-sm text-[#111827] outline-none transition focus:border-[#071d3a] focus:ring-2 focus:ring-[#071d3a]/10"
                                />
                            </div>

                            <div className="mt-5">
                                <label
                                    htmlFor="password"
                                    className="text-sm font-medium text-slate-700"
                                >
                                    Password
                                </label>
                                <div className="relative mt-2">
                                    <input
                                        id="password"
                                        name="password"
                                        type="password"
                                        autoComplete="current-password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full rounded-md border border-[#d9e1ec] bg-white px-4 py-3 pr-11 text-sm text-[#111827] outline-none transition focus:border-[#071d3a] focus:ring-2 focus:ring-[#071d3a]/10"
                                    />
                                    <span
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-slate-400"
                                        aria-hidden="true"
                                    >
                                        ◉
                                    </span>
                                </div>
                            </div>

                            <div className="mt-5 flex items-center justify-between gap-4">
                                <label className="flex items-center gap-2 text-sm text-slate-600">
                                    <input
                                        name="remember"
                                        type="checkbox"
                                        className="h-4 w-4 rounded border-[#d9e1ec] accent-[#071d3a]"
                                    />
                                    Remember me
                                </label>

                                <button
                                    type="button"
                                    className="text-sm font-medium text-blue-600 hover:text-blue-700"
                                >
                                    Forgot password?
                                </button>
                            </div>

                            <button
                                type="submit"
                                className="mt-6 w-full rounded-md bg-[#071d3a] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0b274d]"
                            >
                                Sign In
                            </button>
                        </form>

                        <p className="mt-6 text-center text-sm text-slate-600">
                            Don't have an account?{" "}
                            <Link
                                to="/dashboard"
                                className="font-semibold text-blue-600 hover:text-blue-700"
                            >
                                Register
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default LoginPage;
