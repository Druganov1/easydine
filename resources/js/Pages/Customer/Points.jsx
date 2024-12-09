import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { usePage } from '@inertiajs/react';

export default function Points() {
    const { props } = usePage();
    return (
        <AuthenticatedLayout>
            <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg dark:bg-gray-800">
                <div className="p-6 text-gray-900 dark:text-gray-100">
                    Je hebt op dit moment {props.auth.user.points} punten.
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
