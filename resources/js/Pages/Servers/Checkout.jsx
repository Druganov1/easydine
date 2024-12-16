import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useState } from 'react';

export default function Checkout() {
    const [step, setStep] = useState(1);
    const [tableNumber, setTableNumber] = useState('');
    const [orders, setOrders] = useState({});
    const [receipt, setReceipt] = useState({});

    const handlePrev = () => {
        setStep(step - 1);
    };

    const handleNext = () => {
        setStep(step + 1);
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
            </div>
        </AuthenticatedLayout>
    );
}
