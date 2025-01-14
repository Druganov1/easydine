import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { useState } from 'react';
import { router } from '@inertiajs/react';

const getStockStatus = (stock) => {
    if (stock === 0) {
        return {
            text: 'Uitverkocht',
            className: 'bg-red-100 text-red-800'
        };
    } else if (stock < 20) {
        return {
            text: 'Bijna uitverkocht',
            className: 'bg-orange-100 text-orange-800'
        };
    } else {
        return {
            text: 'Op voorraad',
            className: 'bg-green-100 text-green-800'
        };
    }
};

export default function BarInventory({ drinks }) {
    const [inventory, setInventory] = useState(drinks);
    const [hasChanges, setHasChanges] = useState(false);

    const updateStock = (id, change) => {
        setInventory(currentInventory => {
            const newInventory = currentInventory.map(drink => {
                if (drink.id === id) {
                    const newStock = Math.max(0, drink.stock + change); // Voorkom negatieve voorraad
                    return { ...drink, stock: newStock };
                }
                return drink;
            });
            setHasChanges(true);
            return newInventory;
        });
    };

    const handleSave = () => {
        router.post(route('bar.inventory.update'), {
            inventory: inventory
        }, {
            onSuccess: () => {
                setHasChanges(false);
            },
        });
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    Voorraad Drank
                </h2>
            }
        >
            <Head title="Voorraad Drank" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm dark:bg-gray-800">
                        <div className="p-6">
                            <div className="mb-4 flex justify-end">
                                <button
                                    onClick={handleSave}
                                    disabled={!hasChanges}
                                    className={`rounded px-4 py-2 text-white ${
                                        hasChanges
                                            ? 'bg-blue-500 hover:bg-blue-600'
                                            : 'bg-gray-400 cursor-not-allowed'
                                    }`}
                                >
                                    Wijzigingen Opslaan
                                </button>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                    <thead className="bg-gray-50 dark:bg-gray-700">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                                                Naam
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                                                Categorie
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                                                Prijs
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                                                Status
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                                                Voorraad
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-300">
                                                Alcohol
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-800">
                                        {inventory.map((drink) => {
                                            const stockStatus = getStockStatus(drink.stock);
                                            return (
                                                <tr key={drink.id}>
                                                    <td className="whitespace-nowrap px-6 py-4">
                                                        <div className="text-sm text-gray-900 dark:text-gray-100">
                                                            {drink.name}
                                                        </div>
                                                    </td>
                                                    <td className="whitespace-nowrap px-6 py-4">
                                                        <div className="text-sm text-gray-900 dark:text-gray-100">
                                                            {drink.category}
                                                        </div>
                                                    </td>
                                                    <td className="whitespace-nowrap px-6 py-4">
                                                        <div className="text-sm text-gray-900 dark:text-gray-100">
                                                            €{Number(drink.price).toFixed(2)}
                                                        </div>
                                                    </td>
                                                    <td className="whitespace-nowrap px-6 py-4">
                                                        <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${stockStatus.className}`}>
                                                            {stockStatus.text}
                                                        </span>
                                                    </td>
                                                    <td className="whitespace-nowrap px-6 py-4">
                                                        <div className="flex items-center space-x-2">
                                                            <button
                                                                onClick={() => updateStock(drink.id, -1)}
                                                                className="rounded bg-red-500 px-2 py-1 text-white hover:bg-red-600"
                                                            >
                                                                -
                                                            </button>
                                                            <span className="w-12 text-center text-sm text-gray-900 dark:text-gray-100">
                                                                {drink.stock}
                                                            </span>
                                                            <button
                                                                onClick={() => updateStock(drink.id, 1)}
                                                                className="rounded bg-green-500 px-2 py-1 text-white hover:bg-green-600"
                                                            >
                                                                +
                                                            </button>
                                                        </div>
                                                    </td>
                                                    <td className="whitespace-nowrap px-6 py-4">
                                                        <div className="text-sm text-gray-900 dark:text-gray-100">
                                                            {drink.contains_alcohol ? 'Ja' : 'Nee'}
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
} 