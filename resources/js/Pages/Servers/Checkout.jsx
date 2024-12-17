import InputError from '@/Components/InputError';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Icon } from '@iconify/react';
import { router } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function Checkout() {
    const [step, setStep] = useState(1);
    const [tableNumber, setTableNumber] = useState('');
    const [orders, setOrders] = useState({});
    const [receipt, setReceipt] = useState({});
    const [countdown, setCountdown] = useState(5);
    const [paymentSuccess, setPaymentSuccess] = useState();
    const [errors, setError] = useState({
        tableNumber: '',
        paymentFinal: '',
    });
    const [paymentMethod, setPaymentMethod] = useState('');

    const handlePrev = () => {
        setStep(step - 1);
    };

    const handlePaymentMethod = (method) => {
        handleNext();
        setPaymentMethod(method);
    };

    useEffect(() => {
        setError((prev) => ({
            ...prev,
            tableNumber: '',
        }));
    }, [tableNumber]);

    useEffect(() => {
        setError((prev) => ({
            ...prev,
            paymentFinal: '',
        }));
    }, [paymentMethod]);

    const handleNext = () => {
        setStep(step + 1);
    };

    useEffect(() => {
        if (step === 5) {
            const timer = setInterval(() => {
                setCountdown((prev) => {
                    if (prev === 1) {
                        clearInterval(timer);
                        router.visit(route('servers.pos'));
                    }
                    return prev - 1;
                });
            }, 1000);

            return () => clearInterval(timer);
        }
    }, [step]);

    const handlePayment = (status) => {
        axios
            .post(route('api.pos.handlepayment'), {
                paymentMethod,
                receiptId: receipt.id,
                status: status,
            })
            .then((response) => {
                console.log(response.data);
                if (response.data.success) {
                    setStep(5);
                    setPaymentSuccess(true);
                }
            })
            .catch((error) => {
                setPaymentSuccess(false);
                setStep(5);
                console.error('Error finalizing payment: ', error);
            });
    };

    const formatCurrency = (value) => {
        const floatValue = parseFloat(value);
        return new Intl.NumberFormat('nl-NL', {
            style: 'currency',
            currency: 'EUR',
            minimumFractionDigits: 2,
        }).format(floatValue);
    };

    const addTax = (total) => {
        total = parseFloat(total);

        const tax = getTax(total);
        const taxTotal = tax + total;
        return total + tax; // Return total including tax
    };

    const getTax = (total) => {
        total = parseFloat(total);

        const tax = total * (9 / 100);
        return Math.ceil(tax * 100) / 100; // Round up to two decimal places
    };

    const checkTableNumber = () => {
        axios
            .post(route('api.pos.getorder'), {
                tableNumber,
            })
            .then((response) => {
                if (response.data.success) {
                    setReceipt(response.data.receipt);
                    setOrders(response.data.orders);
                    setStep(2);
                }
            })
            .catch((error) => {
                setError((prev) => ({
                    ...prev,
                    tableNumber: error.response.data.message,
                }));
                console.error('Error submitting order:', error);
            });
    };

    return (
        <AuthenticatedLayout>
            <div className="container mx-auto p-4">
                <h2 className="mb-4 text-2xl font-bold">Nieuwe bestelling</h2>
                {step > 1 && step != 5 && (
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
                                onChange={(e) => setTableNumber(e.target.value)}
                                placeholder="Tafelnummer"
                                className="w-full rounded-md border border-gray-300 p-2"
                                required
                            />
                            <InputError message={errors.tableNumber} />
                        </div>

                        <button
                            onClick={() => checkTableNumber()}
                            disabled={!tableNumber}
                            className={`rounded-md bg-blue-500 px-4 py-2 text-white ${!tableNumber ? 'cursor-not-allowed opacity-50' : ''}`}
                        >
                            Volgende
                        </button>
                    </div>
                )}

                {step === 2 && (
                    <div>
                        <div className="mb-4 max-w-md rounded-lg border border-gray-300 bg-gray-50 p-4 text-gray-800 shadow-md shadow-gray-500/20">
                            <h2 className="mb-4 border-b border-dashed border-gray-400 pb-2 text-center text-2xl font-bold">
                                Bon #{receipt.id}
                            </h2>
                            <div className="mb-2 flex justify-between">
                                <span className="font-semibold">
                                    Tafelnummer:
                                </span>
                                <span className="text-gray-700">
                                    {receipt.table_id}
                                </span>
                            </div>

                            <div className="space-y-1">
                                {orders.map((order) =>
                                    order.order_items.map((item, index) => (
                                        <div
                                            key={index}
                                            className="flex justify-between"
                                        >
                                            <span>
                                                {item.menu_item.name} x{' '}
                                                {item.quantity}
                                            </span>
                                            <span>
                                                {formatCurrency(
                                                    item.menu_item.price *
                                                        item.quantity,
                                                )}
                                            </span>
                                        </div>
                                    )),
                                )}
                            </div>

                            <hr className="my-4 border-dashed border-gray-400" />

                            <div className="flex justify-between text-lg">
                                <span>Subtotaal</span>
                                <span>
                                    {formatCurrency(receipt.total_price)}
                                </span>
                            </div>

                            <div className="flex justify-between text-lg">
                                <span>BTW (9%)</span>
                                <span>
                                    {formatCurrency(
                                        getTax(receipt.total_price),
                                    )}
                                </span>
                            </div>

                            <hr className="my-4 border-dashed border-gray-400" />

                            <div className="flex justify-between text-xl font-bold">
                                <span>Totaal (incl. BTW)</span>
                                <span>
                                    {formatCurrency(
                                        addTax(receipt.total_price),
                                    )}
                                </span>
                            </div>
                        </div>

                        <button
                            onClick={handleNext}
                            className={`rounded-md bg-blue-500 px-4 py-2 text-white`}
                        >
                            Afrekenen
                        </button>
                    </div>
                )}

                {step === 3 && (
                    <div>
                        <h3 className="mb-4 text-xl font-semibold">
                            Selecteer betaalmethode
                        </h3>
                        <div className="flex gap-2">
                            <button
                                onClick={() => handlePaymentMethod('card')}
                                className="flex w-1/5 flex-col items-center justify-center gap-4 rounded-lg border border-black p-5 transition-all hover:scale-105"
                            >
                                <p className="text-2xl text-black">PIN</p>
                                <Icon
                                    icon="ic:round-fiber-pin"
                                    className="size-10 text-black"
                                />
                            </button>
                            <button
                                onClick={() => handlePaymentMethod('cash')}
                                className="flex w-1/5 flex-col items-center justify-center gap-4 rounded-lg border border-black p-5 transition-all hover:scale-105"
                            >
                                <p className="text-2xl text-black">Contant</p>
                                <Icon
                                    icon="ion:cash-outline"
                                    className="size-10 text-black"
                                />
                            </button>
                        </div>
                    </div>
                )}

                {step === 4 && (
                    <div>
                        {paymentMethod === 'card' && (
                            <div>
                                <h3 className="mb-4 text-xl font-semibold">
                                    Gegevens verstuurd naar pinapparaat
                                </h3>

                                <p className="mb-4 italic text-slate-500">
                                    Simuleer betaling
                                </p>
                                <div className="flex gap-4">
                                    <button
                                        onClick={() => handlePayment(true)}
                                        className="rounded-md bg-blue-500 p-2 text-white"
                                    >
                                        Betaald
                                    </button>
                                    <button
                                        onClick={() => handlePayment(false)}
                                        className="rounded-md bg-red-500 p-2 text-white"
                                    >
                                        Annuleer
                                    </button>
                                </div>
                            </div>
                        )}
                        {paymentMethod === 'cash' && (
                            <div>
                                <h3 className="mb-4 text-xl font-semibold">
                                    Contante betaling
                                </h3>

                                <div className="flex gap-4">
                                    <button
                                        onClick={() => handlePayment(true)}
                                        className="rounded-md bg-blue-500 p-2 text-white"
                                    >
                                        Betaald
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {step === 5 && (
                    <div>
                        {paymentSuccess && (
                            <div>
                                <h3 className="mb-4 text-xl font-semibold">
                                    Betaling is gelukt 🎉
                                </h3>
                                <p>De betaling is gelukt.</p>
                                <p className="mt-2 italic">
                                    Je wordt teruggestuurd over {countdown}{' '}
                                    seconden
                                </p>
                            </div>
                        )}

                        {!paymentSuccess && (
                            <div>
                                <h3 className="mb-4 text-xl font-semibold">
                                    Betaling is mislukt 😢
                                </h3>
                                <p>
                                    De betaling is mislukt, probeer het opnieuw.
                                </p>
                                <button
                                    className="my-2 rounded-lg bg-black px-2 py-1 text-center text-white transition-all hover:px-4"
                                    onClick={handlePrev}
                                >
                                    Terug
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
