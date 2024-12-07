import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function KitchenDashboard() {
    // Later vervang je deze lege array door dynamische data, bijvoorbeeld:
    // const orders = props.orders;
    // of via een API call en state management.
    const orders = []; 

    return (
        <AuthenticatedLayout
            header={<h2 className="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">Keuken Dashboard</h2>}
        >
            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg p-6 text-gray-900 dark:text-gray-100">
                        <h3 className="text-lg font-semibold mb-4">Actieve Bestellingen</h3>
                        {orders.length === 0 ? (
                            <p>Geen bestellingen beschikbaar</p>
                        ) : (
                            <ul className="grid grid-cols-4 gap-4">
                                {orders.map((order, index) => (
                                    <li
                                        key={order.id}
                                        className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg shadow-md text-gray-800 dark:text-gray-200"
                                    >
                                        <h4 className="font-bold mb-2">Bestelling #{index + 1}</h4>
                                        <p><span className="font-semibold">Tafelnummer:</span> {order.tableNumber}</p>
                                        <p><span className="font-semibold">Gerecht:</span> {order.name}</p>
                                        <p><span className="font-semibold">Bijzonderheden:</span> {order.note || 'Geen'}</p>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
