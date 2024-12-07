import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function NewOrder() {
    const { props } = usePage();
    const [step, setStep] = useState(1);
    const [tableNumber, setTableNumber] = useState('');
    const [menuCategories] = useState(props.menuCategories); // Correctly initialize without destructuring
    const [quantities, setQuantities] = useState({});

    const handleNext = () => {
        setStep((prev) => prev + 1);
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
            return { ...prev, [itemId]: newQuantity };
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const orderDetails = Object.entries(quantities).filter(
            ([_, quantity]) => quantity > 0,
        );
        console.log(
            'Order submitted for table:',
            tableNumber,
            'with items:',
            orderDetails,
        );
    };

    return (
        <AuthenticatedLayout>
            <div className="container mx-auto p-4">
                <h2 className="mb-4 text-2xl font-bold">Nieuwe bestelling</h2>
                {step > 1 && (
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
                    <form onSubmit={handleSubmit}>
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
                            type="submit"
                            className="mt-4 rounded-md bg-blue-500 px-4 py-2 text-white"
                        >
                            Voeg toe aan bon
                        </button>
                    </form>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
