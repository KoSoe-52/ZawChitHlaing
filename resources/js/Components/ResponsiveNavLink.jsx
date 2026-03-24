import { Link } from '@inertiajs/react';

export default function ResponsiveNavLink({
    active = false,
    className = '',
    children,
    ...props
}) {
    return (
        <Link
            {...props}
            className={`flex w-full items-start border-l-4 py-2 pe-4 ps-3 ${
                active
                    ? 'border-lime-400 bg-green-800 text-white focus:border-lime-300 focus:bg-green-900 focus:text-white'
                    : 'border-transparent text-green-100 hover:border-green-400 hover:bg-green-800/50 hover:text-white focus:border-green-400 focus:bg-green-800/50 focus:text-white'
            } text-base font-medium transition duration-150 ease-in-out focus:outline-none ${className}`}
        >
            {children}
        </Link>
    );
}
