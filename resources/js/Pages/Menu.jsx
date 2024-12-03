import FrontendShell from '@/Layouts/FrontendShell';
import { Head, usePage } from '@inertiajs/react';

export default function Menu() {
    const menuCategories = usePage().props.menuCategories;

    menuCategories.forEach((element) => {
        console.log(element.menuItems);
    });

    return (
        <FrontendShell>
            <Head title="Menu" />

            <section className="container mx-auto flex min-h-screen items-center justify-center">
                <div className="flex w-2/4 flex-col space-y-3">
                    {menuCategories.map((category) => (
                        <div key={category.id} className="mb-6">
                            {/* Category Header */}
                            <div className="flex w-full items-center rounded-full">
                                <div className="flex-1 rounded-lg border-b border-slate-700"></div>
                                <span className="px-8 py-3 text-lg font-semibold uppercase leading-8 tracking-widest text-black">
                                    {category.name}
                                </span>
                                <div className="flex-1 rounded-lg border-b border-slate-700"></div>
                            </div>

                            {/* Menu Items */}
                            <div className="mt-4 space-y-4">
                                {category.menuItems.length > 0 ? (
                                    category.menuItems.map((menuItem) => (
                                        <div
                                            key={menuItem.id}
                                            className="flex items-center justify-between space-y-1 border-b pb-4"
                                        >
                                            <div>
                                                <p className="text-lg font-semibold text-gray-700">
                                                    {menuItem.name}
                                                </p>
                                                <p className="text-sm italic text-gray-500">
                                                    {menuItem.description}
                                                </p>
                                            </div>
                                            <div className="flex items-center justify-center">
                                                <p className="text-lg font-semibold text-gray-700">
                                                    €{' '}
                                                    {menuItem.price.toFixed(2)}
                                                </p>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-sm italic text-slate-500">
                                        Geen items beschikbaar
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}

                    <div className="flex w-full items-center rounded-full">
                        <div className="flex-1 rounded-lg border-b border-slate-700"></div>
                        <span className="px-8 py-3 text-lg font-semibold uppercase leading-8 tracking-widest text-black">
                            Voorgerechten
                        </span>
                        <div className="flex-1 rounded-lg border-b border-slate-700"></div>
                    </div>
                    <div className="flex justify-between space-y-1">
                        <div>
                            <p className="text-lg font-semibold text-gray-700">
                                Bruschetta
                            </p>
                            <p className="text-sm italic text-gray-500">
                                Geroosterd brood met tomaten en basilicum.
                            </p>
                        </div>
                        <div className="flex items-center justify-center">
                            <p className="text-lg font-semibold text-gray-700">
                                € 5,00
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </FrontendShell>
    );
}
