<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Order;


class KitchenController extends Controller
{
    public function index()
    {
        $orders = Order::with(['orderItems.menuItem'])->get();
        return Inertia::render('Kitchen/KitchenDashboard', [
            'orders' => $orders
        ]);

    }
}
