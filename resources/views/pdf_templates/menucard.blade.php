<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>Menukaart</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        /* Prevent menu items from breaking across pages */
        .menu-item {
            page-break-inside: avoid;
        }
    </style>
</head>
<body>

    <section class="flex items-center justify-center min-h-screen">
        <div class="flex flex-col w-3/4 space-y-3">

            <h1 class="text-lg font-bold text-center text-black">
                Menukaart
            </h1>
            @foreach ($menuCategories as $category)
            <div class="mb-6">

                <div class="flex items-center w-full rounded-full">
                    <div class="flex-1 border-b rounded-lg border-slate-700"></div>
                    <span class="px-8 py-3 text-lg font-semibold leading-8 tracking-widest text-black uppercase">
                        {{$category->name}}
                    </span>
                    <div class="flex-1 border-b rounded-lg border-slate-700"></div>
                </div>

                <div class="mt-4 space-y-4">
                    @foreach ($category->menuItems as $menuItem)
                        <div
                        class="flex items-center justify-between pb-4 space-y-1 border-b border-dashed border-slate-300 menu-item"
                    >
                        <div>
                            <p class="text-lg font-semibold text-gray-700">
                                {{$menuItem->name}}
                            </p>
                            <p class="text-sm italic text-gray-500">
                                {{$menuItem->description}}
                            </p>
                        </div>
                        <div class="flex items-center justify-center">
                            <p class="text-lg font-semibold text-gray-700">
                                € {{$menuItem->price}}
                            </p>
                        </div>
                    </div>
                    @endforeach
            </div>
            @endforeach
        </div>
    </section>

</body>
</html>
