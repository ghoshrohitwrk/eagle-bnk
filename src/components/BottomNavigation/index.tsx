const navItems = [
    ['🏠', 'Home'],
    ['💳', 'Accounts'],
    ['🔄', 'Txns'],
    ['📊', 'Stats'],
    ['👤', 'Profile']
];

const BottomNavigation =()  => {
    return (
        <div className="flex justify-between text-xs border-t bg-white py-2 px-4">
            {navItems.map(([icon, label]) => (
                <button
                    key={label}
                    type="button"
                    aria-label={label}
                    className="flex flex-col items-center"
                >
                    <span className="text-lg" aria-hidden="true">
                        {icon}
                    </span>

                    <span>
                        {label}
                    </span>
                </button>
            ))}
        </div>
    );
}

export default BottomNavigation;
