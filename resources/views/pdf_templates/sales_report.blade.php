<!DOCTYPE html>
<html lang="nl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Verkooprapport</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        @page {
            margin: 2cm;
        }
    </style>
</head>
<body class="font-sans text-gray-800 bg-white">
    <div class="mx-auto max-w-5xl">
        <div class="pb-6 mb-8 text-center border-b border-gray-200">
            <div class="mb-2 text-3xl font-bold text-gray-900">EasyDine</div>
            <div class="text-xl text-gray-700">Verkooprapport</div>
            <div class="mt-2 text-sm text-gray-600">
                Periode: {{ $period }}
            </div>
        </div>

        <div class="grid grid-cols-2 gap-6 mb-8">
            <div class="p-6 bg-white rounded-lg border border-gray-200 shadow-sm">
                <div class="mb-1 text-sm font-medium text-gray-600">Totaal Bestellingen</div>
                <div class="text-2xl font-bold text-gray-900">{{ $totalOrders }}</div>
            </div>
            <div class="p-6 bg-white rounded-lg border border-gray-200 shadow-sm">
                <div class="mb-1 text-sm font-medium text-gray-600">Totale Omzet</div>
                <div class="text-2xl font-bold text-gray-900">€ {{ number_format($totalRevenue, 2, ',', '.') }}</div>
            </div>
            <div class="p-6 bg-white rounded-lg border border-gray-200 shadow-sm">
                <div class="mb-1 text-sm font-medium text-gray-600">Totaal Gasten</div>
                <div class="text-2xl font-bold text-gray-900">{{ $totalGuests }}</div>
            </div>
            <div class="p-6 bg-white rounded-lg border border-gray-200 shadow-sm">
                <div class="mb-1 text-sm font-medium text-gray-600">Gemiddelde Orderwaarde</div>
                <div class="text-2xl font-bold text-gray-900">€ {{ $totalOrders > 0 ? number_format($totalRevenue / $totalOrders, 2, ',', '.') : '0,00' }}</div>
            </div>
        </div>

        <div class="mb-8">
            <h2 class="mb-4 text-xl font-bold text-gray-900">Best Verkochte Gerechten</h2>
            <div class="overflow-x-auto">
                <table class="w-full">
                    <thead>
                        <tr class="bg-gray-50">
                            <th class="px-6 py-3 text-sm font-semibold text-left text-gray-900">Gerecht</th>
                            <th class="px-6 py-3 text-sm font-semibold text-left text-gray-900">Aantal Verkocht</th>
                            <th class="px-6 py-3 text-sm font-semibold text-left text-gray-900">Prijs per Stuk</th>
                            <th class="px-6 py-3 text-sm font-semibold text-left text-gray-900">Totale Omzet</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-200">
                        @foreach($popularDishes as $dish)
                        <tr class="hover:bg-gray-50">
                            <td class="px-6 py-4 text-sm text-gray-900">{{ $dish->menuItem->name }}</td>
                            <td class="px-6 py-4 text-sm text-gray-900">{{ $dish->total_ordered }}</td>
                            <td class="px-6 py-4 text-sm text-gray-900">€ {{ number_format($dish->menuItem->price, 2, ',', '.') }}</td>
                            <td class="px-6 py-4 text-sm text-gray-900">€ {{ number_format($dish->total_ordered * $dish->menuItem->price, 2, ',', '.') }}</td>
                        </tr>
                        @endforeach
                    </tbody>
                </table>
            </div>
        </div>

        <div class="mb-8">
            <h2 class="mb-4 text-xl font-bold text-gray-900">Verkoop per Categorie</h2>
            <div class="overflow-x-auto">
                <table class="w-full">
                    <thead>
                        <tr class="bg-gray-50">
                            <th class="px-6 py-3 text-sm font-semibold text-left text-gray-900">Categorie</th>
                            <th class="px-6 py-3 text-sm font-semibold text-left text-gray-900">Aantal Verkocht</th>
                            <th class="px-6 py-3 text-sm font-semibold text-left text-gray-900">Totale Omzet</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-200">
                        @foreach($categoryStats as $stat)
                        <tr class="hover:bg-gray-50">
                            <td class="px-6 py-4 text-sm text-gray-900">{{ $stat->category_name }}</td>
                            <td class="px-6 py-4 text-sm text-gray-900">{{ $stat->items_sold }}</td>
                            <td class="px-6 py-4 text-sm text-gray-900">€ {{ number_format($stat->revenue, 2, ',', '.') }}</td>
                        </tr>
                        @endforeach
                    </tbody>
                </table>
            </div>
        </div>

        <div class="pt-6 text-sm text-center text-gray-500 border-t border-gray-200">
            Gegenereerd op {{ now()->format('d-m-Y H:i:s') }}
        </div>
    </div>
</body>
</html>
