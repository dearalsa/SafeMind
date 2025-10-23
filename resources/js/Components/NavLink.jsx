import { Link } from '@inertiajs/react';

export default function NavLink({ active = false, className = '', children, ...props }) {
    return (
        <Link
            {...props}
            className={`relative inline-flex items-center text-base sm:text-lg font-fredoka text-gray-800 transition-all duration-300 ease-out
                ${active ? 'text-black' : 'hover:text-black'}
                hover:-translate-y-0.5 hover:scale-[1.05]
                focus:outline-none
                ${className}
            `}
            style={{
                textDecoration: 'none',
                outline: 'none',
                boxShadow: 'none',
            }}
        >
            {children}
        </Link>
    );
}
