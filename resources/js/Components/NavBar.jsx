import { Link } from '@inertiajs/react';

export default function NavBar() {
    return (
        <>
            <nav className="flex justify-around gap-10 p-4 tracking-widest text-white">
                <Link
                    href="/"
                    className="text-black transition-transform duration-200 ease-in-out hover:scale-105"
                >
                    Home
                </Link>
                <Link
                    href={route('menu.index')}
                    className="text-black transition-transform duration-200 ease-in-out hover:scale-105"
                >
                    Menu
                </Link>
                <a
                    href="#"
                    className="text-black transition-transform duration-200 ease-in-out hover:scale-105"
                >
                    Services
                </a>
                <a
                    href="#"
                    className="text-black transition-transform duration-200 ease-in-out hover:scale-105"
                >
                    Contact
                </a>
                <Link
                    href={route('customer.login')}
                    className="text-black transition-transform duration-200 ease-in-out hover:scale-105"
                >
                    Inloggen
                </Link>
            </nav>
        </>
    );
}
