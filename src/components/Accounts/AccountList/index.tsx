import AccountItem from '../AccountItem';
import type { Account } from '../../../types';

interface Props {
    accounts: Account[];
}

export default function AccountsList({ accounts }: Props) {
    return (
        <section className="rounded-lg border border-[#d9e1ec] bg-white p-4 shadow-sm">
            <div className="mb-2 flex items-center justify-between">
                <h2 className="text-sm font-semibold text-[#111827]">
                    My accounts
                </h2>

                <button
                    type="button"
                    className="text-xs font-medium text-blue-600 outline-none hover:text-blue-700 focus-visible:ring-2 focus-visible:ring-blue-500/30"
                >
                    View all
                </button>
            </div>

            {accounts.map(account => (
                <AccountItem
                    key={account.id}
                    account={account}
                />
            ))}
        </section>
    );
}
