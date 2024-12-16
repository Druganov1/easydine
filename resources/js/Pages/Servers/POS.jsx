import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Icon } from '@iconify/react';
import { Link } from '@inertiajs/react';

export default function POS() {
    return (
        <AuthenticatedLayout>
            <div className="flex">
                <Link
                    href={route('servers.pos.checkout')}
                    className="flex flex-col items-center justify-center gap-4 rounded-lg border border-black p-5 transition-all hover:scale-105"
                >
                    <p className="text-2xl text-black">Tafel afrekenen</p>
                    <Icon
                        icon="healthicons:magnifying-glass-outline"
                        className="size-10 text-black"
                    />
                </Link>
            </div>
        </AuthenticatedLayout>
    );
}
