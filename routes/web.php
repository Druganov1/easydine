<?php

use App\Http\Controllers\MenucardController;
use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ReservationController;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Home');
});


Route::get('/menu', [MenucardController::class, 'index'])->name('menu.index');
Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::get('/kitchen', function () {
    return Inertia::render('Kitchen/KitchenDashboard');
})->middleware(['auth', 'verified'])->name('kitchen');


Route::prefix('api')->group(function () {

    // Reservations API routes
    Route::prefix('reservations')->group(function () {
        Route::post('/create', [ReservationController::class, 'create'])->name('api.reservations.create');
        Route::post('/cancel', function () {

        })->name('api.reservations.cancel');

        Route::post('/update', function () {

        })->name('api.reservations.update');

        Route::get('/timeslots', [ReservationController::class, 'timeslots'])->name('api.reservations.timeslots');
    });

});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
