<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Order;


class KitchenController extends Controller
{
    public function index()
    {
        $activeOrders = Order::with(['orderItems.menuItem'])
            ->whereIn('status', ['pending', 'in_progress'])
            ->get();
        
        $completedOrders = Order::with(['orderItems.menuItem'])
            ->where('status', 'completed')
            ->orderBy('finished_at', 'desc')
            ->take(20)  // Limit to last 20 completed orders, adjust as needed
            ->get();

        return Inertia::render('Kitchen/KitchenDashboard', [
            'orders' => $activeOrders,
            'completedOrders' => $completedOrders
        ]);
    }

    public function startOrder(Request $request)
    {
        $order = Order::findOrFail($request->order_id);
        $order->update([
            'started_at' => now(),
            'status' => 'in_progress'
        ]);
        return response()->json([
            'message' => 'Order started',
            'time' => now()
        ], 201);
    }

    public function finishOrder(Request $request)
    {
        $order = Order::findOrFail($request->order_id);
        $finishedAt = now();
        
        $order->update([
            'finished_at' => $finishedAt,
            'status' => 'completed'
        ]);
        
        return response()->json([
            'message' => 'Order finished',
            'time' => $finishedAt->toISOString()
        ], 201);
    }
}
