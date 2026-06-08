import type { ReactNode } from 'react';
import { NavLink } from 'react-router';

const sidebarItems = [
    { icon: '⌂', label: 'Dashboard', path: '/dashboard' },
    { icon: '▣', label: 'Accounts', path: '/accounts' },
    { icon: '⇄', label: 'Transactions', path: '/transactions' },
    { icon: '▭', label: 'Cards', path: '/cards' },
    { icon: '○', label: 'Profile', path: '/profile' },
    { icon: '⚙', label: 'Settings', path: '/settings' }
];

interface Props {
    children: ReactNode;
}

export default function AppShell({ children }: Props) {
    return (
        <main className="min-h-screen bg-[#f4f7fb] p-2 text-[#111827] sm:p-4 md:p-8">
            <div className="mx-auto flex min-h-[calc(100vh-1rem)] max-w-7xl overflow-hidden rounded-lg border border-[#d9e1ec] bg-white shadow-xl shadow-slate-200/70 sm:min-h-[calc(100vh-2rem)] md:min-h-[calc(100vh-4rem)]">
                <aside
                    className="flex w-16 shrink-0 flex-col bg-[#071d3a] px-2 py-5 text-white lg:w-64 lg:px-5 lg:py-8"
                    aria-label="Primary"
                >
                    <div className="mb-8 flex items-center justify-center gap-3 lg:mb-10 lg:justify-start">
                        <span className="text-3xl text-accent" aria-hidden="true">🦅</span>
                        <span className="hidden text-sm font-bold tracking-wide lg:inline">
                            EAGLE BANK
                        </span>
                    </div>

                    <nav className="space-y-2" aria-label="Main navigation">
                        {sidebarItems.map(item => (
                            <NavLink
                                key={item.label}
                                to={item.path}
                                aria-label={item.label}
                                className={({ isActive }) =>
                                    isActive
                                        ? 'flex w-full items-center justify-center gap-3 rounded-md bg-white/10 px-3 py-3 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-accent lg:justify-start'
                                        : 'flex w-full items-center justify-center gap-3 rounded-md px-3 py-3 text-sm text-white/80 outline-none hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-accent lg:justify-start'
                                }
                                title={item.label}
                            >
                                <span className="w-5 text-center text-base" aria-hidden="true">
                                    {item.icon}
                                </span>
                                <span className="hidden lg:inline">
                                    {item.label}
                                </span>
                            </NavLink>
                        ))}
                    </nav>

                    <button
                        type="button"
                        aria-label="Logout"
                        className="mt-auto flex items-center justify-center gap-3 rounded-md px-3 py-3 text-sm text-white/80 outline-none hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-accent lg:justify-start"
                        title="Logout"
                    >
                        <span className="w-5 text-center" aria-hidden="true">↪</span>
                        <span className="hidden lg:inline">
                            Logout
                        </span>
                    </button>
                </aside>

                <div className="min-w-0 flex-1 bg-[#f8fafc]">
                    {children}
                </div>
            </div>
        </main>
    );
}
