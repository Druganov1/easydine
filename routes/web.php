<?php

use App\Http\Controllers\MenucardController;
use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ReservationController;
use App\Http\Controllers\DiningController;
use Inertia\Inertia;
use App\Http\Controllers\KitchenController;
use App\Http\Controllers\CustomerController;
use App\Http\Controllers\CashRegisterController;
use App\Http\Controllers\BarController;
use App\Http\Controllers\ManagementController;

Route::get('/', function () {
    return Inertia::render('Home');
});


Route::get('/menu', [MenucardController::class, 'index'])->name('menu.index');

Route::get('/menukaart', [MenucardController::class, 'showMenuPDF'])->name('menu.pdf');

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::prefix('bar')->middleware(['auth', 'verified', 'role:bartenders|management'])->group(function () {
    Route::get('/', [BarController::class, 'index'])->name('bar');
    Route::get('/inventory', [BarController::class, 'inventory'])->name('bar.inventory');
});

Route::prefix('customer')->middleware(['auth', 'verified'])->group(function () {
    Route::get('/points', [CustomerController::class, 'points'])->name('customer.points');
});



Route::prefix('kitchen')->middleware(['auth', 'verified', 'role:kitchenStaff|management'])->group(function () {
    Route::get('/', [KitchenController::class, 'index'])->name('kitchen');
});


Route::prefix('servers')->middleware(['auth', 'verified', 'role:servers|management'])->group(function () {
    Route::get('/orders', function () {
        return Inertia::render('Servers/Orders');
    })->name('servers.orders');




    Route::get('/cashregister', function () {
        return Inertia::render('Servers/POS');
    })->name('servers.pos');
    Route::get('/cashregister/checkout', function () {
        return Inertia::render('Servers/Checkout');
    })->name('servers.pos.checkout');
    Route::get('/orders/new', [DiningController::class, 'newOrderView'])->name('servers.orders.new');
});


Route::prefix('admin')->middleware(['auth', 'verified', 'role:management'])->group(function () {
    Route::get('/dashboard', [ManagementController::class, 'index'])->name('management.dashboard');
    Route::get('/sales-report', [ManagementController::class, 'generateSalesReport'])->name('management.sales-report');
    Route::get('/menu/edit', [MenucardController::class, 'edit'])->name('management.menu.edit');
    Route::post('/menu/edit', [MenucardController::class, 'update'])->name('management.menu.update');
});



Route::prefix('api')->group(function () {

    // Reservations API routes

    Route::prefix('orders')->middleware(['auth', 'verified'])->group(function () {
        Route::post('/create', [DiningController::class, 'createNewOrder'])->name('api.orders.create');
        Route::post('/start-order', [KitchenController::class, 'startOrder'])->name('api.orders.start');
        Route::post('/finish-order', [KitchenController::class, 'finishOrder'])->name('api.orders.finish');

        Route::post('/check_member_id', [CustomerController::class, 'checkMemberId'])->name('api.orders.memberid.check');
        Route::post('/existing-receipt', [DiningController::class, 'checkExistingReceipt'])->name('api.orders.checkExistingReceipt');

    });


    Route::prefix('pos')->middleware(['auth', 'verified'])->group(function () {


        Route::post('/getorder', [CashRegisterController::class, 'getOrder'])->name('api.pos.getorder');
        Route::post('/handlepayment', [CashRegisterController::class, 'handlePayment'])->name('api.pos.handlepayment');

    });


    Route::prefix('reservations')->group(function () {
        Route::post('/create', [ReservationController::class, 'create'])->name('api.reservations.create');
        Route::post('/cancel', function () {

        })->name('api.reservations.cancel');

        Route::post('/update', function () {

        })->name('api.reservations.update');

        Route::get('/timeslots', [ReservationController::class, 'timeslots'])->name('api.reservations.timeslots');
    });

    Route::prefix('api')->group(function () {
        Route::prefix('bar')->middleware(['auth', 'verified'])->group(function () {
            Route::post('/start-order', [BarController::class, 'startOrder'])->name('api.bar.start-order');
            Route::post('/finish-order', [BarController::class, 'finishOrder'])->name('api.bar.finish-order');
        });
    });

});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::post('/menu/categories', [MenucardController::class, 'storeCategory'])->name('menu.categories.store');
    Route::delete('/menu/categories/{category}', [MenucardController::class, 'destroyCategory'])->name('menu.categories.destroy');
    Route::post('/menu/items', [MenucardController::class, 'storeMenuItem'])->name('menu.items.store');
    Route::delete('/menu/items/{item}', [MenucardController::class, 'destroyMenuItem'])->name('menu.items.destroy');
    Route::post('/menu/categories/{category}', [MenucardController::class, 'updateCategory'])->name('menu.categories.update');
    Route::post('/menu/items/{item}', [MenucardController::class, 'updateMenuItem'])->name('menu.items.update');
});

Route::post('/bar/inventory/update', [BarController::class, 'updateInventory'])->name('bar.inventory.update');

require __DIR__.'/auth.php';
