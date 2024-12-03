<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reservation Confirmation</title>
    <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
</head>
<body class="bg-gray-100">
    <div class="max-w-lg p-6 mx-auto bg-white shadow-md">
        <div class="mb-6 text-center">
            <h1 class="text-2xl font-bold text-gray-800">Reservation Confirmation</h1>
        </div>
        <div class="mb-6">
            <p class="text-gray-700">Dear {{ $reservation->first_name }} {{ $reservation->last_name }},</p>
            <p class="mt-4 text-gray-700">
                Thank you for choosing EasyDine. We received your reservation for
                <span class="text-black">{{ $reservation->guest_count }}</span> guests on
                <span class="text-black">{{ \Carbon\Carbon::parse($reservation->date)->format('j F Y') }}</span> at
                <span class="text-black">{{ \Carbon\Carbon::parse($reservation->date)->format('H:i') }}</span>, and it is currently awaiting confirmation.
            </p>
            <p class="mt-4 text-gray-700">We look forward to serving you.</p>
        </div>
        <div class="text-center text-gray-500">
            <p>&copy; {{ date('Y') }} EasyDine. All rights reserved.</p>
        </div>
    </div>
</body>
</html>
