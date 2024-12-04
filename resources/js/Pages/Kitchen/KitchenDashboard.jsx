import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function KitchenDashboard() {
    return (
        <AuthenticatedLayout
            header={<h2 className="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">Keuken Dashboard</h2>}
        >
            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900 dark:text-gray-100">
                            Welkom bij het keukenoverzicht!
                            <div className="p-6">
                                <h3 className="text-lg font-semibold">Actieve Bestellingen</h3>
                                <ul className="mt-4 space-y-2">
                                    <li className="p-4 bg-gray-100 rounded-lg shadow-md">Bestelling #101</li>
                                    <li className="p-4 bg-gray-100 rounded-lg shadow-md">Bestelling #102</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
