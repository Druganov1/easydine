import PrimaryButton from '@/Components/PrimaryButton';
import FrontendShell from '@/Layouts/FrontendShell';
import { Head, Link } from '@inertiajs/react';

export default function Home() {
    return (
        <FrontendShell>
            <Head title="Home" />
            <section className="relative h-screen w-full">
                <img
                    className="h-full w-full object-cover"
                    src="/assets/img/bg-restaurant.jpg"
                    alt="Restaurant background"
                />
                <div className="absolute inset-0 bg-gray-800 opacity-50"></div>

                {/* Centered Text */}
                <div className="container absolute inset-0 mx-auto flex items-center justify-around">
                    <div>
                        <h2 className="uppercase tracking-widest text-white">
                            easydine
                        </h2>
                        <h1 className="text-6xl font-bold text-white">
                            Welkom bij Easydine
                        </h1>
                        <p className="mt-2 text-xl text-white">
                            De beste plek om je culinaire ervaringen te delen.
                        </p>
                    </div>
                    <div className="flex gap-5">
                        <PrimaryButton role='link' href={route('menu.index')} className="px-10 py-5">
                        
                        Bekijk menu

                  
                        </PrimaryButton>
                        <PrimaryButton className="px-10 py-5">
                            Reserveer nu
                        </PrimaryButton>
                    </div>
                </div>
            </section>
        </FrontendShell>
    );
}
