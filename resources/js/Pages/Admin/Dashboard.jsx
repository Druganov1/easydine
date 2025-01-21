import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { router, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function Dashboard() {
    const { statistics } = usePage().props;

    console.log(usePage().props);
    const [timeframe, setTimeframe] = useState(statistics.timeframe);

    const timeframeLabels = {
        today: 'Vandaag',
        week: 'Deze Week',
        month: 'Deze Maand',
        year: 'Dit Jaar',
    };

    const handleTimeframeChange = (newTimeframe) => {
        setTimeframe(newTimeframe);
        router.get(
            route('management.dashboard'),
            { timeframe: newTimeframe },
            {
                preserveState: true,
                preserveScroll: true,
            },
        );
    };

    const generateSalesReport = () => {
        window.open(route('management.sales-report', { timeframe }), '_blank');
    };

    return (
        <AuthenticatedLayout>
            <div className="container mx-auto p-4">
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-2xl font-bold">Overzicht Dashboard</h2>
                    <button
                        onClick={generateSalesReport}
                        className="rounded-lg bg-[#b66d33] px-4 py-2 text-white transition-colors duration-200 hover:bg-[#8f5628]"
                    >
                        Omzetrapport genereren
                    </button>
                </div>

                {/* Timeframe Filter */}
                <div className="mb-6">
                    <div className="inline-flex self-center rounded-lg shadow-sm">
                        {Object.entries(timeframeLabels).map(
                            ([period, label]) => (
                                <button
                                    key={period}
                                    onClick={() =>
                                        handleTimeframeChange(period)
                                    }
                                    type="button"
                                    className={`-ms-px inline-flex items-center gap-x-2 border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-800 shadow-sm first:ms-0 first:rounded-s-lg last:rounded-e-lg hover:bg-gray-50 focus:z-10 focus:bg-gray-50 focus:outline-none disabled:pointer-events-none disabled:opacity-50`}
                                >
                                    <span
                                        className={`${timeframe === period ? 'rounded-full border-2 border-[#b66d33] font-black' : ''} px-2`}
                                    >
                                        {label}
                                    </span>
                                </button>
                            ),
                        )}
                    </div>
                </div>

                {/* Statistics Cards */}
                <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="rounded-lg border border-gray-400 p-6">
                        <h3 className="mb-2 text-lg font-semibold">
                            Totaal Aantal Bestellingen
                        </h3>
                        <p className="text-3xl font-bold">
                            {statistics.totalOrders}
                        </p>
                    </div>
                    <div className="rounded-lg border border-gray-400 p-6">
                        <h3 className="mb-2 text-lg font-semibold">
                            Totale Omzet
                        </h3>
                        <p className="text-3xl font-bold">
                            € {statistics.totalRevenue.toFixed(2)}
                        </p>
                    </div>
                </div>

                {/* Popular Dishes */}
                <div className="rounded-lg border border-gray-400 p-6">
                    <h3 className="mb-4 text-xl font-semibold">
                        Populaire Gerechten
                    </h3>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead>
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                                        Gerecht
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                                        Aantal Bestellingen
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                                        Prijs per Stuk
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                                        Totale Omzet
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 bg-white">
                                {statistics.popularDishes.map((dish) => {
                                    const price = dish.menu_item
                                        ? parseFloat(dish.menu_item.price) || 0
                                        : 0;
                                    return (
                                        <tr key={dish.menu_item_id}>
                                            <td className="whitespace-nowrap px-6 py-4">
                                                {dish.menu_item?.name ||
                                                    'Onbekend gerecht'}
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4">
                                                {dish.total_ordered}
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4">
                                                € {price.toFixed(2)}
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4">
                                                €{' '}
                                                {(
                                                    dish.total_ordered * price
                                                ).toFixed(2)}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
