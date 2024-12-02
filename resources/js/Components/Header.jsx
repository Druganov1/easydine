import NavBar from './NavBar';

export default function Header() {
    return (
        <header className="fixed top-0 z-50 w-full">
            <div className="flex h-24 w-full items-center justify-around bg-white">
                <img
                    src="/assets/img/brand-logo.png"
                    className="w-64 object-cover"
                    alt="Logo"
                />
                <NavBar />
            </div>
        </header>
    );
}
