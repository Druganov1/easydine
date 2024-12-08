import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

const newOrderSound = new Audio('/assets/audio/new_order.mp3');

export default function KitchenDashboard() {
    const { props } = usePage();
    
    const [orders, setOrders] = useState(props.orders || []);

    const isFoodItem = (category) => {
        return category < 4 || category === 8;
    };

    const isLate = (order) => {
        const fifteenMinutesAgo = new Date().getTime() - 15 * 60 * 1000;
        const orderTime = new Date(order.created_at).getTime();
        return orderTime < fifteenMinutesAgo;
    };

    // Houd de huidige tijd bij om timers te updaten
    const [currentTime, setCurrentTime] = useState(Date.now());

    useEffect(() => {
        Echo.channel('kitchen').stopListening('OrderCreated');
    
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
        // Interval om elke seconde de huidige tijd te updaten
        const interval = setInterval(() => {
            setCurrentTime(Date.now());
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    // Optioneel: Check elke minuut of de bestelling laat is (re-render)
    useEffect(() => {
        const interval = setInterval(() => {
            setOrders((orders) => [...orders]); // Force re-render
        }, 60000);
        return () => clearInterval(interval);
    }, []);

    const formatTime = (ms) => {
        const hours = Math.floor(ms / 3600000);
        const minutes = Math.floor((ms % 3600000) / 60000);
        const seconds = Math.floor((ms % 60000) / 1000);

        const hh = String(hours).padStart(2, '0');
        const mm = String(minutes).padStart(2, '0');
        const ss = String(seconds).padStart(2, '0');
        return `${hh}:${mm}:${ss}`;
    };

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
                                {orders.map((order) => {
                                    const orderTime = new Date(order.created_at).getTime();
                                    const elapsed = currentTime - orderTime;
                                    const timeString = formatTime(elapsed);

                                    return (
                                        <li
                                            key={order.id}
                                            className={`relative rounded-lg p-4 text-gray-800 shadow-md dark:text-gray-200 ${
                                                isLate(order)
                                                    ? 'animate-pulse bg-red-500/50'
                                                    : 'bg-gray-700'
                                            }`}
                                        >
                                            {/* Timer rechtsboven */}
                                            <div className="absolute top-2 right-2 text-sm bg-gray-900 text-white px-2 py-1 rounded">
                                                {timeString}
                                            </div>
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
                                                            {item.menu_item.name}{' '}
                                                            x {item.quantity}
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
                                    );
                                })}
                            </ul>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
