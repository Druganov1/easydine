import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Icon } from '@iconify/react';

export default function Orders() {
    return (
        <AuthenticatedLayout>
            <div className="flex">
                <div className="flex flex-col items-center justify-center gap-4 rounded-lg border border-black p-5 transition-all hover:scale-105">
                    <p className="text-2xl text-black">Nieuwe bestelling</p>
                    <Icon
                        icon="qlementine-icons:new-16"
                        className="size-10 text-black"
                    />
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
