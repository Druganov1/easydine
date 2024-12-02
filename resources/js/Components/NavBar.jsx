export default function NavBar() {
    return (
        <>
            <nav className="flex justify-around gap-10 p-4 tracking-widest text-white">
                <a
                    href="#"
                    className="text-black transition-transform duration-200 ease-in-out hover:scale-105"
                >
                    Home
                </a>
                <a
                    href="#"
                    className="text-black transition-transform duration-200 ease-in-out hover:scale-105"
                >
                    About
                </a>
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
            </nav>
        </>
    );
}
