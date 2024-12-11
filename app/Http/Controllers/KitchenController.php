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

    public function startOrder(Request $request)
    {
        $order = Order::findOrFail($request->order_id);
        $order->update(['started_at' => now()]);
        return response()->json([
            'message' => 'Order started',
            'time' => now()
        ], 201);
    }

    public function finishOrder(Request $request)
    {
        $order = Order::findOrFail($request->order_id);
        $order->update(['finished_at' => now()]);
        return response()->json([
            'message' => 'Order finished',
            'time' => now()
        ], 201);
    }
}
