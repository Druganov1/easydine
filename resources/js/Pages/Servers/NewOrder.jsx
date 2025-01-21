import InputError from '@/Components/InputError';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { router, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function NewOrder() {
    const { props } = usePage();
    const [step, setStep] = useState(1);
    const [tableNumber, setTableNumber] = useState('');
    const [menuCategories] = useState(props.menuCategories); // Correctly initialize without destructuring
    const [memberId, setMemberId] = useState('');
    const [showMemberIdPrompt, setShowMemberIdPrompt] = useState(true);
    const [showMemberIdInput, setShowMemberIdInput] = useState(false);
    const [guestCount, setGuestCount] = useState(1);
    const [points, setPoints] = useState(0);
    const [currentCategory, setCurrentCategory] = useState(1);
    const [remarks, setRemarks] = useState('');
    const [errors, setError] = useState({
        memberId: '',
        tableNumber: '',
        guestCount: '',
    });
    const [quantities, setQuantities] = useState({});
    const [price, setPrice] = useState(0);
    const [countdown, setCountdown] = useState(5);

    useEffect(() => {
        if (step === 3) {
            checkExistingReceipt();
        }
        if (step === 6) {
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

    const checkExistingReceipt = () => {
        axios
            .post(route('api.orders.checkExistingReceipt'), {
                tableNumber,
            })
            .then((response) => {
                // In here we check if the table number already has an existing receipt, and we check if the memberid has been asked for
                if (response.data.existing) {
                    setMemberId(response.data.receipt.member_id);
                    setShowMemberIdPrompt(false);
                } else {
                    setShowMemberIdPrompt(true); // we need to reset the memberid prompt, in case it was set to false and table number was changed
                }
            })
            .catch((error) => {
                console.error('Error checking receipt:', error);
            });
    };

    const checkMemberId = async (memberId) => {
        try {
            const response = await axios.post(
                route('api.orders.memberid.check'),
                {
                    memberId,
                },
            );
            return response.data.valid;
        } catch (error) {
            console.error('Error checking memberId:', error);
            return false; // Return false or handle error appropriately
        }
    };

    const handleNext = () => {
        let incrementStep = 1;
        if (step === 3) {
            showMemberIdPrompt ? (incrementStep = 1) : (incrementStep = 2);
        }
        setStep((prev) => prev + incrementStep);
    };

    const calculateTotalPrice = (quantities) => {
        let total = 0;

        menuCategories.forEach((category) => {
            category.menu_items.forEach((item) => {
                const quantity = quantities[item.id] || 0;
                total += item.price * quantity;
            });
        });

        setPoints(total * 10);

        return total;
    };

    const handleMemberId = async () => {
        if (showMemberIdInput) {
            const valid = await checkMemberId(memberId);
            console.log(valid);

            if (!valid) {
                setMemberId('');

                setError((prev) => ({
                    ...prev,
                    memberId: 'Dit lidmaatschapsnummer bestaat niet',
                }));
                return;
            }

            setError((prev) => ({ ...prev, memberId: '' }));
        }
        // Reset memberId and proceed to next step
        handleNext();
    };

    const handlePrev = () => {
        let decrementStep = 1;
        if (step === 5) {
            showMemberIdPrompt ? (decrementStep = 1) : (decrementStep = 2);
        }
        setStep((prev) => prev - decrementStep);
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
                memberId,
                remarks,
                guestCount,
            })
            .then((response) => {
                setStep(6);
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
                {step > 1 && step != 6 && (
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
                        <h3 className="mb-4 text-xl font-semibold">
                            Hoeveel gasten zijn er?
                        </h3>
                        <div className="mb-4">
                            <input
                                type="number"
                                min="1"
                                value={guestCount}
                                onChange={(e) => setGuestCount(e.target.value)}
                                placeholder="Aantal gasten"
                                className="w-full rounded-md border border-gray-300 p-2"
                                required
                            />
                            <InputError message={errors.guestCount} />
                        </div>
                        <button
                            onClick={handleNext}
                            disabled={!guestCount}
                            className={`rounded-md bg-blue-500 px-4 py-2 text-white ${!guestCount ? 'cursor-not-allowed opacity-50' : ''}`}
                        >
                            Volgende
                        </button>
                    </div>
                )}

                {step === 3 && (
                    <div className="flex flex-col">
                        <div className="inline-flex self-center rounded-lg shadow-sm">
                            {menuCategories.map((category) => (
                                <button
                                    key={category.id} // Ensure a unique key for this element
                                    onClick={() =>
                                        setCurrentCategory(category.id)
                                    }
                                    type="button"
                                    className={`-ms-px inline-flex items-center gap-x-2 border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-800 shadow-sm first:ms-0 first:rounded-s-lg last:rounded-e-lg hover:bg-gray-50 focus:z-10 focus:bg-gray-50 focus:outline-none disabled:pointer-events-none disabled:opacity-50`}
                                >
                                    <span
                                        className={` ${currentCategory === category.id ? 'rounded-full border-2 border-[#b66d33] font-black' : ''} px-2`}
                                    >
                                        {category.name}
                                    </span>
                                </button>
                            ))}
                        </div>
                        <div>
                            {menuCategories.map((category) => {
                                if (currentCategory === category.id) {
                                    return (
                                        <div
                                            key={category.id} // Ensure a unique key for this element
                                            className="mb-6 p-4"
                                        >
                                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                                {category.menu_items.map(
                                                    (item) => (
                                                        <div
                                                            key={item.id} // Ensure a unique key for each menu item
                                                            className="rounded-md border border-gray-400 p-4"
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
                                                                        {quantities[
                                                                            item
                                                                                .id
                                                                        ] || 0}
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
                                                    ),
                                                )}
                                            </div>
                                        </div>
                                    );
                                }
                                return null;
                            })}

                            <button
                                onClick={handleNext}
                                disabled={Object.values(quantities).every(
                                    (value) => value === 0,
                                )}
                                className={`mt-4 rounded-md bg-blue-500 px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50`}
                            >
                                Voeg toe aan bon
                            </button>
                        </div>
                    </div>
                )}

                {step === 4 && (
                    <div>
                        <h3 className="mb-4 text-xl font-semibold">
                            Heeft de klant een lidmaatschapsnummer?
                        </h3>
                        <div className="mb-4">
                            <select
                                value={showMemberIdInput} // Ensure this matches the state type (boolean)
                                onChange={(e) => {
                                    setShowMemberIdInput(
                                        e.target.value === 'true',
                                    );
                                }}
                                name="w-full rounded-md border border-gray-300 p-2"
                                id="memberId"
                            >
                                <option value={false}>Nee</option>
                                <option value={true}>Ja</option>
                            </select>
                        </div>

                        {showMemberIdInput && (
                            <div className="mb-4">
                                <input
                                    type="text"
                                    value={memberId}
                                    onChange={(e) =>
                                        setMemberId(e.target.value)
                                    }
                                    placeholder="Lidmaatschapsnummer"
                                    className="w-full rounded-md border border-gray-300 p-2"
                                    required
                                />
                                <InputError
                                    message={errors.memberId}
                                    className="mt-2"
                                />
                            </div>
                        )}
                        <button
                            onClick={handleMemberId}
                            disabled={showMemberIdInput && !memberId}
                            className={`rounded-md bg-blue-500 px-4 py-2 text-white ${showMemberIdInput && !memberId ? 'cursor-not-allowed opacity-50' : ''}`}
                        >
                            Volgende
                        </button>
                    </div>
                )}

                {step === 5 && (
                    <div>
                        <h3 className="mb-4 text-xl font-semibold">
                            Bestellingsoverzicht
                        </h3>
                        <div className="mb-4">
                            <ul className="list-disc">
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
                        <hr className="mb-2 w-1/5 border-gray-300"></hr>
                        <p className="mb-4">
                            <span className="font-semibold">Klantnummer:</span>{' '}
                            {memberId || 'Geen klantnummer'}
                        </p>
                        {memberId && (
                            <p className="mb-4">
                                <span className="font-semibold">
                                    Punten voor deze bestelling:
                                </span>{' '}
                                {Math.floor(points)}
                            </p>
                        )}
                        <p className="mb-4">
                            <span className="font-semibold">Tafelnummer:</span>{' '}
                            {tableNumber}
                        </p>
                        <p>
                            <span className="font-semibold">Totale prijs:</span>{' '}
                            € {price.toFixed(2)}
                        </p>

                        <div className="mb-4 mt-8">
                            <h3 className="mb text-xl font-semibold">
                                Opmerkingen?
                            </h3>
                            <div className="max-w-sm space-y-3">
                                <textarea
                                    value={remarks}
                                    onChange={(e) => setRemarks(e.target.value)}
                                    className="block h-auto max-h-96 w-full rounded-lg border border-gray-300 bg-gray-100 px-4 py-3 text-sm focus:border-blue-500 focus:ring-blue-500 disabled:pointer-events-none disabled:opacity-50"
                                    rows="3"
                                    placeholder="Bijv: bruschetta zonder tomaat"
                                ></textarea>
                            </div>
                        </div>
                        <button
                            onClick={handleSubmit}
                            className="rounded-md bg-blue-500 px-4 py-2 text-white"
                        >
                            Bevestig bestelling
                        </button>
                    </div>
                )}

                {step === 6 && (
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
