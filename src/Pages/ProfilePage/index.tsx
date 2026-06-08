import AppShell from '../../components/AppShell';
import { useProfileData } from '../../hooks/useProfileData';

const formatDate = (date: string) => new Date(date).toLocaleDateString(
    'en-GB',
    {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    }
);

interface EditButtonProps {
    label: string;
}

const EditButton = ({ label }: EditButtonProps) => (
    <button
        type="button"
        aria-label={label}
        className="flex h-8 w-8 items-center justify-center rounded-md border border-[#d9e1ec] text-slate-500 outline-none hover:border-[#071d3a]/30 hover:text-[#071d3a] focus-visible:ring-2 focus-visible:ring-[#071d3a]/30"
    >
        <span aria-hidden="true">✎</span>
    </button>
);

export default function ProfilePage() {
    const { profile, loading, error } = useProfileData();

    if (loading) {
        return (
            <AppShell>
                <div className="flex min-h-[70vh] items-center justify-center">
                    <div className="text-center" role="status" aria-live="polite">
                        <div
                            className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-[#071d3a] border-t-transparent"
                            aria-hidden="true"
                        />
                        <p className="text-sm text-slate-500">
                            Loading profile...
                        </p>
                    </div>
                </div>
            </AppShell>
        );
    }

    if (error || !profile) {
        return (
            <AppShell>
                <div className="flex min-h-[70vh] items-center justify-center px-5">
                    <div className="rounded-lg border border-red-100 bg-white p-5 text-sm font-medium text-red-600 shadow-sm">
                        {error ?? 'Profile not found'}
                    </div>
                </div>
            </AppShell>
        );
    }

    return (
        <AppShell>
            <header className="px-5 py-6 md:px-8">
                <div>
                    <h1 className="text-xl font-semibold text-[#111827]">
                        Profile
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        View and manage your personal details
                    </p>
                </div>
            </header>

            <section className="grid gap-5 px-5 pb-6 md:px-8 xl:grid-cols-[0.8fr_1.2fr]">
                <div className="rounded-lg border border-[#d9e1ec] bg-white p-6 shadow-sm">
                    <div className="flex flex-col items-center text-center">
                        <div
                            className="flex h-24 w-24 items-center justify-center rounded-full bg-[#e6edf6] text-3xl font-bold text-[#071d3a]"
                            aria-hidden="true"
                        >
                            {profile.firstName[0]}
                            {profile.lastName[0]}
                        </div>

                        <h2 className="mt-4 text-2xl font-bold text-[#111827]">
                            {profile.fullName}
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Customer ID {profile.id}
                        </p>
                    </div>

                    <div className="mt-6 grid gap-3 border-t border-slate-100 pt-5">
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-slate-500">
                                Member since
                            </span>
                            <span className="text-sm font-semibold text-[#111827]">
                                {formatDate(profile.createdAt)}
                            </span>
                        </div>

                        <div className="flex items-center justify-between">
                            <span className="text-sm text-slate-500">
                                Last updated
                            </span>
                            <span className="text-sm font-semibold text-[#111827]">
                                {formatDate(profile.updatedAt)}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="grid gap-5">
                    <section className="rounded-lg border border-[#d9e1ec] bg-white p-5 shadow-sm">
                        <h2 className="text-sm font-semibold text-[#111827]">
                            Contact details
                        </h2>

                        <div className="mt-4 grid gap-4">
                            <div className="flex items-center justify-between gap-4 rounded-md border border-slate-100 p-4">
                                <div className="min-w-0">
                                    <p className="text-xs font-medium uppercase text-slate-400">
                                        Email
                                    </p>
                                    <p className="mt-1 truncate text-sm font-semibold text-[#111827]">
                                        {profile.email}
                                    </p>
                                </div>

                                <EditButton label="Edit email" />
                            </div>

                            <div className="flex items-center justify-between gap-4 rounded-md border border-slate-100 p-4">
                                <div className="min-w-0">
                                    <p className="text-xs font-medium uppercase text-slate-400">
                                        Phone
                                    </p>
                                    <p className="mt-1 text-sm font-semibold text-[#111827]">
                                        {profile.phone}
                                    </p>
                                </div>

                                <EditButton label="Edit phone number" />
                            </div>
                        </div>
                    </section>

                    <section className="rounded-lg border border-[#d9e1ec] bg-white p-5 shadow-sm">
                        <h2 className="text-sm font-semibold text-[#111827]">
                            Address
                        </h2>

                        {profile.address ? (
                            <div className="mt-4 rounded-md border border-slate-100 p-4 text-sm leading-6 text-slate-600">
                                <p className="font-semibold text-[#111827]">
                                    {profile.address.line1}
                                </p>
                                {profile.address.line2 && (
                                    <p>{profile.address.line2}</p>
                                )}
                                <p>{profile.address.city}</p>
                                <p>{profile.address.postcode}</p>
                                <p>{profile.address.country}</p>
                            </div>
                        ) : (
                            <p className="mt-4 text-sm text-slate-500">
                                No address saved.
                            </p>
                        )}
                    </section>

                    <section className="rounded-lg border border-[#d9e1ec] bg-white p-5 shadow-sm">
                        <h2 className="text-sm font-semibold text-[#111827]">
                            Preferences
                        </h2>

                        <div className="mt-4 grid gap-3 md:grid-cols-3">
                            <div className="rounded-md border border-slate-100 p-4">
                                <p className="text-xs text-slate-500">
                                    Notifications
                                </p>
                                <p className="mt-2 text-sm font-semibold text-[#111827]">
                                    {profile.preferences?.notifications ? 'Enabled' : 'Disabled'}
                                </p>
                            </div>

                            <div className="rounded-md border border-slate-100 p-4">
                                <p className="text-xs text-slate-500">
                                    Marketing emails
                                </p>
                                <p className="mt-2 text-sm font-semibold text-[#111827]">
                                    {profile.preferences?.marketingEmails ? 'Enabled' : 'Disabled'}
                                </p>
                            </div>

                            <div className="rounded-md border border-slate-100 p-4">
                                <p className="text-xs text-slate-500">
                                    Two-factor auth
                                </p>
                                <p className="mt-2 text-sm font-semibold text-[#111827]">
                                    {profile.preferences?.twoFactorEnabled ? 'Enabled' : 'Disabled'}
                                </p>
                            </div>
                        </div>
                    </section>
                </div>
            </section>
        </AppShell>
    );
}
