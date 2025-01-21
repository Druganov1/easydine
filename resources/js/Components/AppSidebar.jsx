import { usePage } from '@inertiajs/react';
import SideBarNavButton from './SideBarNavButton';

export default function AppSidebar() {
    const { props } = usePage();

    const checkRole = (role) => {
        return props.auth.roles.some((userRole) => userRole.name === role);
    };

    return (
        <aside className="hidden bg-[#b66d33] md:flex md:w-2/6 xl:w-1/6">
            {/* Sidebar for mobile */}
            <div className="fixed left-0 top-0 h-screen w-3/5 bg-[#b66d33] transition-transform duration-300 md:hidden">
                {/* Logo and content */}
                <div>
                    <a href="">
                        <img
                            src="/assets/img/brand-logo.png"
                            alt="logo"
                            className="mx-auto mt-5 w-3/4"
                        />
                    </a>
                </div>
                <div className="mx-auto mt-5 w-3/4 border-[0.1px] border-slate-600"></div>
                <div className="flex h-[90%] flex-col justify-between">
                    <nav className="mx-10">
                        <ul className="mt-5 text-sm font-normal text-white">
                            {/* Role-based buttons */}
                            {checkRole('customer') && (
                                <>
                                    <SideBarNavButton
                                        name="Reserveringen"
                                        icon="uil:calender"
                                        href="#"
                                    />
                                    <SideBarNavButton
                                        name="Punten"
                                        icon="ph:coins"
                                        href="#"
                                    />
                                </>
                            )}
                            {checkRole('kitchenStaff') && (
                                <SideBarNavButton
                                    name="Kitchen Bestellingen"
                                    icon="lets-icons:order"
                                    href={route('kitchen')}
                                />
                            )}
                            {checkRole('bartenders') && (
                                <>
                                    <SideBarNavButton
                                        name="Bartender Bestellingen"
                                        icon="lets-icons:bartender"
                                        href={route('bar')}
                                    />
                                    <SideBarNavButton
                                        name="Voorraad Drank"
                                        icon="lets-icons:inventory"
                                        href={route('bar.inventory')}
                                    />
                                </>
                            )}
                            {checkRole('management') && (
                                <SideBarNavButton
                                    name="Management"
                                    icon="lets-icons:management"
                                    href="#"
                                />
                            )}
                            {checkRole('servers') && (
                                <SideBarNavButton
                                    name="Servers Bestellingen"
                                    icon="lets-icons:order"
                                    href={route('servers.orders')}
                                />
                            )}
                        </ul>
                    </nav>
                    <div className="relative mb-7 flex w-3/4 items-center gap-4 self-center rounded-lg border border-slate-600 px-3 py-3">
                        <img
                            className="size-10 rounded-full"
                            src="https://static.vecteezy.com/system/resources/thumbnails/008/442/086/small_2x/illustration-of-human-icon-user-symbol-icon-modern-design-on-blank-background-free-vector.jpg"
                            alt="profile"
                        />
                        <div className="flex flex-col overflow-hidden text-sm text-white">
                            <h4>{props.auth.user.name}</h4>
                        </div>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="1.5"
                            stroke="currentColor"
                            className="absolute right-0 size-6 text-white"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"
                            />
                        </svg>
                    </div>
                </div>
            </div>

            {/* Sidebar for desktop */}
            <div className="hidden h-screen w-full md:flex md:flex-col">
                <div>
                    <a href="">
                        <img
                            src="/assets/img/brand-logo.png"
                            alt="logo"
                            className="mx-auto mt-5 w-3/4"
                        />
                    </a>
                </div>
                <div className="mx-auto mt-5 w-3/4 border-[0.1px] border-slate-600"></div>
                <div className="flex h-[90%] flex-col justify-between">
                    <nav className="mx-10">
                        <ul className="mt-5 text-sm font-normal text-white">
                            {/* Role-based buttons */}
                            {checkRole('customer') && (
                                <>
                                    <SideBarNavButton
                                        name="Reserveringen"
                                        icon="uil:calender"
                                        href="#"
                                    />
                                    <SideBarNavButton
                                        name="Punten"
                                        icon="ph:coins"
                                        href="#"
                                    />
                                </>
                            )}
                            {checkRole('kitchenStaff') && (
                                <>
                                    <SideBarNavButton
                                        name="Bestellingen"
                                        icon="lets-icons:order"
                                        href={route('kitchen')}
                                    />
                                </>
                            )}
                            {checkRole('bartenders') && (
                                <>
                                    <SideBarNavButton
                                        name="Bartender Orders"
                                        icon="lets-icons:bartender"
                                        href={route('bar')}
                                    />
                                    <SideBarNavButton
                                        name="Voorraad Drank"
                                        icon="lets-icons:inventory"
                                        href={route('bar.inventory')}
                                    />
                                </>
                            )}
                            {checkRole('management') && (
                                <>
                                    <SideBarNavButton
                                        name="Overzicht"
                                        icon="mdi:user"
                                        href={route('management.dashboard')}
                                    />
                                    <SideBarNavButton
                                        name="Menukaart"
                                        icon="ic:outline-menu-book"
                                        href={route('management.dashboard')}
                                    />
                                </>
                            )}
                            {checkRole('servers') && (
                                <>
                                    <SideBarNavButton
                                        name="Bestellingen"
                                        icon="lets-icons:order"
                                        href={route('servers.orders')}
                                    />
                                    <SideBarNavButton
                                        name="Kassa"
                                        icon="mdi:cash-register"
                                        href={route('servers.pos')}
                                    />
                                </>
                            )}
                        </ul>
                    </nav>
                    <div className="relative mb-7 flex w-3/4 items-center gap-4 self-center rounded-lg border border-slate-600 px-3 py-3">
                        <img
                            className="size-10 rounded-full"
                            src="https://static.vecteezy.com/system/resources/thumbnails/008/442/086/small_2x/illustration-of-human-icon-user-symbol-icon-modern-design-on-blank-background-free-vector.jpg"
                            alt="profile"
                        />
                        <div className="flex flex-col overflow-hidden text-sm text-white">
                            <h4>{props.auth.user.name}</h4>
                        </div>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="1.5"
                            stroke="currentColor"
                            className="absolute right-0 size-6 text-white"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"
                            />
                        </svg>
                    </div>
                </div>
            </div>
        </aside>
    );
}
