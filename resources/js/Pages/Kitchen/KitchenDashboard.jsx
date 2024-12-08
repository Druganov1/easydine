import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function KitchenDashboard() {
    const { props } = usePage();

    const newOrderSound = new Audio('/assets/audio/new_order.mp3');
    const [orders, setOrders] = useState(props.orders);

    const isFoodItem = (category) => {
        return category < 4 || category === 8;
    };

    const isLate = (order) => {
        const fifteenMinutesAgo = new Date().getTime() - 15 * 60 * 1000;
        const orderTime = new Date(order.created_at).getTime();
        return orderTime < fifteenMinutesAgo;
    };

    useEffect(() => {
        const channel = Echo.channel('kitchen');

        channel.listen('OrderCreated', (e) => {
            let data = e.data;
            console.log(data.order);
            newOrderSound.play();
            setOrders((orders) => [...orders, data.order]);
        });

        return () => {
            channel.stopListening('kitchen');
        };
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            // Force a re-render to check for late orders
            setOrders((orders) => [...orders]);
        }, 60000); // Check every 60 seconds

        return () => clearInterval(interval); // Clean up interval on unmount
    }, []);

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    Keuken Dashboard
                </h2>
            }
        >
            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white p-6 text-gray-900 shadow-sm sm:rounded-lg dark:bg-gray-800 dark:text-gray-100">
                        <h3 className="mb-4 text-lg font-semibold">
                            Actieve Bestellingen
                        </h3>
                        {orders.length === 0 ? (
                            <p>Geen bestellingen beschikbaar</p>
                        ) : (
                            <ul className="grid grid-cols-4 gap-4">
                                {orders.map((order) => (
                                    <li
                                        key={order.id}
                                        className={`rounded-lg p-4 text-gray-800 shadow-md dark:text-gray-200 ${
                                            isLate(order)
                                                ? 'animate-pulse bg-red-500/50'
                                                : 'bg-gray-700'
                                        }`}
                                    >
                                        <h4 className="mb-2 font-bold">
                                            Bestelling #{order.id}
                                        </h4>
                                        <div>
                                            <span className="font-semibold">
                                                Tafelnummer:
                                            </span>{' '}
                                            {order.table_number}
                                        </div>
                                        <div>
                                            <span className="font-semibold">
                                                Gerechten:
                                            </span>
                                            {order.order_items
                                                .filter((item) =>
                                                    isFoodItem(
                                                        item.menu_item
                                                            .category_id,
                                                    ),
                                                )
                                                .map((item) => (
                                                    <div
                                                        key={item.id}
                                                        className="my-2 rounded-lg bg-slate-600 p-2"
                                                    >
                                                        {item.menu_item.name} x{' '}
                                                        {item.quantity}
                                                    </div>
                                                ))}
                                        </div>
                                        <div>
                                            <span className="font-semibold">
                                                Bijzonderheden:
                                            </span>{' '}
                                            {order.customer_remarks || 'Geen'}
                                        </div>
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
