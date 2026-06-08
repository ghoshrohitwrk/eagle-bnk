const actions = [
    {
        id: 'transfer',
        icon: '💸',
        label: 'Transfer'
    },
    {
        id: 'pay',
        icon: '🧾',
        label: 'Pay Bill'
    },
    {
        id: 'statement',
        icon: '📥',
        label: 'Statement'
    },
    {
        id: 'cards',
        icon: '💳',
        label: 'Cards'
    }
];

export default function QuickActions() {
    return (
        <div className="grid grid-cols-4 bg-white py-4">
            {actions.map(action => (
                <button
                    key={action.id}
                    type="button"
                    className="flex flex-col items-center gap-2"
                >
                    <div
                        className="w-11 h-11 rounded-full bg-gray-100 flex items-center justify-center"
                        aria-hidden="true"
                    >
                        {action.icon}
                    </div>

                    <span className="text-xs">
                        {action.label}
                    </span>
                </button>
            ))}
        </div>
    );
}
