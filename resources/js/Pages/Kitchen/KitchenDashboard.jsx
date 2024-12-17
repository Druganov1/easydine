import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

const newOrderSound = new Audio('/assets/audio/new_order.mp3');

export default function KitchenDashboard() {
    const { props } = usePage();
    const [orders, setOrders] = useState(props.orders || []);
    const [completedOrders, setCompletedOrders] = useState(props.completedOrders || []);

    const isFoodItem = (category) => {
        return category < 4 || category === 8;
    };

    const isLate = (order) => {
        const fifteenMinutesAgo = new Date().getTime() - 15 * 60 * 1000;
        const orderTime = new Date(order.created_at).getTime();
        return orderTime < fifteenMinutesAgo;
    };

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
        const interval = setInterval(() => {
            setCurrentTime(Date.now());
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setOrders((orders) => [...orders]); // Force re-render every minute to update late status
        }, 60000);
        return () => clearInterval(interval);
    }, []);

    const formatTime = (ms) => {
        if (!ms || isNaN(ms)) {
            return '00:00:00';
        }
        
        const hours = Math.floor(ms / 3600000);
        const minutes = Math.floor((ms % 3600000) / 60000);
        const seconds = Math.floor((ms % 60000) / 1000);

        const hh = String(hours).padStart(2, '0');
        const mm = String(minutes).padStart(2, '0');
        const ss = String(seconds).padStart(2, '0');
        
        return `${hh}:${mm}:${ss}`;
    };

    // Filter bestellingen met minstens 1 eetbaar item
    const filteredOrders = orders.filter((order) => {
        const foodItemsCount = order.order_items
            .filter((item) => isFoodItem(item.menu_item.category_id))
            .reduce((sum, item) => sum + item.quantity, 0);

        return foodItemsCount > 0;
    });

    const pendingOrders = filteredOrders.filter((order) => {
        return order.status === 'pending';
    });

    const activeOrders = filteredOrders.filter((order) => {
        return order.status === 'in_progress';
    });

    const handleStartOrder = (orderId) => {
        axios
            .post(route('api.orders.start'), {
                order_id: orderId,
            })
            .then((response) => {
                setOrders((prevOrders) =>
                    prevOrders.map((order) =>
                        order.id === orderId
                            ? { ...order, status: 'in_progress' }
                            : order
                    )
                );
            })
            .catch((error) => {
                console.error('Error submitting order:', error);
            });
    };

    const handleCompleteOrder = (order) => {
        axios
            .post(route('api.orders.finish-order'), {
                order_id: order.id,
            })
            .then((response) => {
                // Remove from active orders
                setOrders((prevOrders) =>
                    prevOrders.filter((o) => o.id !== order.id)
                );
                
                // Add to completed orders with a flag indicating it was just completed
                const completedOrder = {
                    ...order,
                    status: 'completed',
                    finished_at: new Date().toISOString(),
                    justCompleted: true  // Add this flag for newly completed orders
                };
                setCompletedOrders((prev) => [completedOrder, ...prev]);
            })
            .catch((error) => {
                console.error('Error submitting order:', error);
            });
    };

    const renderOrders = (
        ordersToRender,
        {
            showStartButton = false,
            showCompleteButton = false,
            completed = false,
        } = {},
    ) => {
        return (
            <ul className="grid grid-cols-4 gap-4">
                {ordersToRender.map((order) => {
                    let timeString;
                    if (completed) {
                        const startTime = new Date(order.created_at).getTime();
                        const finishTime = new Date(order.finished_at).getTime();
                        // Only add an hour if the order was loaded from props (has no justCompleted flag)
                        const adjustment = order.justCompleted ? 0 : 3600000;
                        const totalTime = (finishTime - startTime) + adjustment;
                        timeString = formatTime(totalTime);
                    } else {
                        const orderTime = new Date(order.created_at).getTime();
                        const elapsed = currentTime - orderTime;
                        timeString = formatTime(elapsed);
                    }

                    const foodItems = order.order_items.filter((item) =>
                        isFoodItem(item.menu_item.category_id),
                    );

                    const containerClasses = `relative rounded-lg p-4 text-gray-800 shadow-md dark:text-gray-200 ${
                        !completed && isLate(order)
                            ? 'animate-pulse bg-red-500/50'
                            : 'bg-gray-700'
                    }`;

                    return (
                        <li key={order.id} className={containerClasses}>
                            <div className="absolute right-2 top-2 rounded bg-gray-900 px-2 py-1 text-sm text-white">
                                {timeString}
                            </div>
                            <h4 className="mb-2 mt-6 font-bold">
                                Bestelling #{order.id}
                            </h4>
                            <div>
                                <span className="font-semibold">
                                    Tafelnummer:
                                </span>{' '}
                                {order.table_number}
                            </div>

                            {showStartButton && (
                                <>
                                    <div>
                                        <span className="font-semibold">
                                            Aantal items:
                                        </span>{' '}
                                        {foodItems.reduce(
                                            (sum, item) => sum + item.quantity,
                                            0,
                                        )}
                                    </div>
                                    <button
                                        onClick={() =>
                                            handleStartOrder(order.id)
                                        }
                                        className="mt-4 inline-block rounded bg-green-600 px-3 py-1 text-white hover:bg-green-700"
                                    >
                                        Start
                                    </button>
                                </>
                            )}

                            {showCompleteButton && (
                                <>
                                    <div className="mt-2 font-semibold">
                                        Gerechten:
                                    </div>
                                    {foodItems.map((item) => (
                                        <div
                                            key={item.id}
                                            className="my-2 rounded-lg bg-slate-600 p-2"
                                        >
                                            {item.menu_item.name} x{' '}
                                            {item.quantity}
                                        </div>
                                    ))}
                                    <div className="mt-2">
                                        <span className="font-semibold">
                                            Bijzonderheden:
                                        </span>{' '}
                                        {order.customer_remarks || 'Geen'}
                                    </div>
                                    <button
                                        onClick={() =>
                                            handleCompleteOrder(order)
                                        }
                                        className="mt-4 inline-block rounded bg-blue-600 px-3 py-1 text-white hover:bg-blue-700"
                                    >
                                        Afronden
                                    </button>
                                </>
                            )}

                            {completed && (
                                <>
                                    <div className="mt-2 font-semibold">
                                        Gerechten:
                                    </div>
                                    {foodItems.map((item) => (
                                        <div
                                            key={item.id}
                                            className="my-2 rounded-lg bg-slate-600 p-2"
                                        >
                                            {item.menu_item.name} x{' '}
                                            {item.quantity}
                                        </div>
                                    ))}
                                    <div className="mt-2">
                                        <span className="font-semibold">
                                            Bijzonderheden:
                                        </span>{' '}
                                        {order.customer_remarks || 'Geen'}
                                    </div>
                                    {/* Geen knoppen en geen knipperen, tijd staat vast */}
                                </>
                            )}
                        </li>
                    );
                })}
            </ul>
        );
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
                    {/* Wachtende Bestellingen */}
                    <div className="overflow-hidden bg-white p-6 text-gray-900 shadow-sm sm:rounded-lg dark:bg-gray-800 dark:text-gray-100">
                        <h3 className="mb-4 text-lg font-semibold">
                            Wachtende Bestellingen
                        </h3>
                        {pendingOrders.length === 0 ? (
                            <p>Geen wachtende bestellingen</p>
                        ) : (
                            renderOrders(pendingOrders, {
                                showStartButton: true,
                            })
                        )}
                    </div>
                </div>

                <div className="mx-auto mt-10 max-w-7xl sm:px-6 lg:px-8">
                    {/* Actieve Bestellingen */}
                    <div className="overflow-hidden bg-white p-6 text-gray-900 shadow-sm sm:rounded-lg dark:bg-gray-800 dark:text-gray-100">
                        <h3 className="mb-4 text-lg font-semibold">
                            Actieve Bestellingen
                        </h3>
                        {activeOrders.length === 0 ? (
                            <p>Geen actieve bestellingen</p>
                        ) : (
                            renderOrders(activeOrders, {
                                showCompleteButton: true,
                            })
                        )}
                    </div>
                </div>

                <div className="mx-auto mt-10 max-w-7xl sm:px-6 lg:px-8">
                    {/* Afgeronde Bestellingen */}
                    <div className="overflow-hidden bg-white p-6 text-gray-900 shadow-sm sm:rounded-lg dark:bg-gray-800 dark:text-gray-100">
                        <h3 className="mb-4 text-lg font-semibold">
                            Afgeronde Bestellingen
                        </h3>
                        {completedOrders.length === 0 ? (
                            <p>Geen afgeronde bestellingen</p>
                        ) : (
                            renderOrders(completedOrders, {
                                completed: true,
                            })
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
