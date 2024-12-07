import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { router, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function NewOrder() {
    const { props } = usePage();
    const [step, setStep] = useState(1);
    const [tableNumber, setTableNumber] = useState('');
    const [menuCategories] = useState(props.menuCategories); // Correctly initialize without destructuring
    const [quantities, setQuantities] = useState({});
    const [price, setPrice] = useState(0);
    const [countdown, setCountdown] = useState(5);

    useEffect(() => {
        if (step === 4) {
            const timer = setInterval(() => {
                setCountdown((prev) => {
                    if (prev === 1) {
                        clearInterval(timer);
                        router.visit(route('servers.orders'));
                    }
                    return prev - 1;
                });
            }, 1000);

            return () => clearInterval(timer);
        }
    }, [step]);

    const handleNext = () => {
        setStep((prev) => prev + 1);
    };

    const calculateTotalPrice = (quantities) => {
        let total = 0;

        menuCategories.forEach((category) => {
            category.menu_items.forEach((item) => {
                const quantity = quantities[item.id] || 0;
                total += item.price * quantity;
            });
        });

        return total;
    };

    const handlePrev = () => {
        setStep((prev) => prev - 1);
    };

    const handleTableSelection = (e) => {
        setTableNumber(e.target.value);
    };

    const updateQuantity = (itemId, increment) => {
        setQuantities((prev) => {
            const currentQuantity = prev[itemId] || 0;
            const newQuantity = increment
                ? currentQuantity + 1
                : Math.max(currentQuantity - 1, 0);

            const updatedQuantities = { ...prev, [itemId]: newQuantity };

            // Update the total price dynamically
            setPrice(calculateTotalPrice(updatedQuantities));

            return updatedQuantities;
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Format the order details into an array of objects
        const orderDetails = Object.entries(quantities)
            .filter(([_, quantity]) => quantity > 0)
            .map(([itemId, quantity]) => ({ itemId, quantity }));

        axios
            .post(route('api.orders.create'), {
                tableNumber,
                orderDetails,
                price,
            })
            .then((response) => {
                setStep(4);
            })
            .catch((error) => {
                console.error('Error submitting order:', error);
            });

        console.log(
            'Order submitted for table:',
            tableNumber,
            'with items:',
            orderDetails,
            'and total price:',
            price,
        );
    };

    return (
        <AuthenticatedLayout>
            <div className="container mx-auto p-4">
                <h2 className="mb-4 text-2xl font-bold">Nieuwe bestelling</h2>
                {step > 1 && step != 4 && (
                    <button
                        className="my-2 rounded-lg bg-black px-2 py-1 text-center text-white transition-all hover:px-4"
                        onClick={handlePrev}
                    >
                        Terug
                    </button>
                )}

                {step === 1 && (
                    <div>
                        <h3 className="mb-4 text-xl font-semibold">
                            Selecteer tafelnummer
                        </h3>
                        <div className="mb-4">
                            <input
                                type="number"
                                min="1"
                                value={tableNumber}
                                onChange={handleTableSelection}
                                placeholder="Tafelnummer"
                                className="w-full rounded-md border border-gray-300 p-2"
                                required
                            />
                        </div>
                        <button
                            onClick={handleNext}
                            disabled={!tableNumber}
                            className={`rounded-md bg-blue-500 px-4 py-2 text-white ${!tableNumber ? 'cursor-not-allowed opacity-50' : ''}`}
                        >
                            Volgende
                        </button>
                    </div>
                )}

                {step === 2 && (
                    <div>
                        {menuCategories.map((category) => (
                            <div
                                key={category.id}
                                className="mb-6 rounded-lg border border-slate-400 p-4"
                            >
                                <h4 className="mb-2 text-lg font-bold">
                                    {category.name}
                                </h4>
                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                    {category.menu_items.map((item) => (
                                        <div
                                            key={item.id}
                                            className="rounded-md border p-4"
                                        >
                                            <h5 className="font-semibold">
                                                {item.name}
                                            </h5>
                                            <p className="text-gray-600">
                                                € {item.price}
                                            </p>

                                            {item.in_stock ? (
                                                <div className="mt-2 flex items-center text-lg">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            updateQuantity(
                                                                item.id,
                                                                false,
                                                            )
                                                        }
                                                        className="rounded-l-md bg-gray-200 px-2 text-gray-700"
                                                    >
                                                        -
                                                    </button>

                                                    <p className="bg-gray-200 px-4">
                                                        {quantities[item.id] ||
                                                            0}
                                                    </p>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            updateQuantity(
                                                                item.id,
                                                                true,
                                                            )
                                                        }
                                                        className="rounded-r-md bg-gray-200 px-2 text-gray-700"
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            ) : (
                                                <p className="animate-pulse font-black text-red-500">
                                                    Uitverkocht
                                                </p>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                        <button
                            onClick={handleNext}
                            className="mt-4 rounded-md bg-blue-500 px-4 py-2 text-white"
                        >
                            Voeg toe aan bon
                        </button>
                    </div>
                )}

                {step === 3 && (
                    <div>
                        <h3 className="mb-4 text-xl font-semibold">
                            Bestellingsoverzicht
                        </h3>
                        <div className="mb-4">
                            <ul>
                                {Object.entries(quantities)
                                    .filter(([_, quantity]) => quantity > 0)
                                    .map(([itemId, quantity]) => {
                                        const item = menuCategories
                                            .flatMap(
                                                (category) =>
                                                    category.menu_items,
                                            )
                                            .find(
                                                (item) =>
                                                    item.id ===
                                                    parseInt(itemId),
                                            );

                                        return (
                                            <li key={itemId} className="mb-2">
                                                {item
                                                    ? item.name
                                                    : 'Onbekend item'}{' '}
                                                - {quantity}x
                                            </li>
                                        );
                                    })}
                            </ul>
                        </div>
                        <p className="mb-4">
                            <span className="font-semibold">Tafelnummer:</span>{' '}
                            {tableNumber}
                        </p>
                        <p className="mb-4">
                            <span className="font-semibold">Totale prijs:</span>{' '}
                            € {price.toFixed(2)}
                        </p>
                        <button
                            onClick={handleSubmit}
                            className="rounded-md bg-blue-500 px-4 py-2 text-white"
                        >
                            Bevestig bestelling
                        </button>
                    </div>
                )}

                {step === 4 && (
                    <div>
                        <h3 className="mb-4 text-xl font-semibold">
                            Bestelling is geplaatst 🎉
                        </h3>
                        <p>
                            De bestelling is succesvol geplaatst. De keuken zal
                            de bestelling zo snel mogelijk bereiden.
                        </p>
                        <p className="mt-2 italic">
                            Je wordt teruggestuurd over {countdown} seconden
                        </p>
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
