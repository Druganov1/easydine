import { Link } from '@inertiajs/react';
import NavBar from './NavBar';

export default function Header() {
    return (
        <header className="fixed top-0 z-50 w-full border-b border-slate-200">
            <div className="flex h-24 w-full items-center justify-around bg-white">
                <Link href="/">
                    <img
                        src="/assets/img/brand-logo.png"
                        className="w-64 object-cover"
                        alt="Logo"
                    />
                </Link>
                <NavBar />
            </div>
        </header>
    );
}
