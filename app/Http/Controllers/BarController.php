<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Order;

class BarController extends Controller
{
    public function index()
    {
        $activeOrders = Order::with(['orderItems.menuItem'])
            ->whereIn('status', ['pending', 'in_progress'])
            ->whereHas('orderItems', function ($query) {
                $query->whereHas('menuItem', function ($q) {
                    $q->whereBetween('category_id', [4, 7]);
                });
            })
            ->get();
            
        $completedOrders = Order::with(['orderItems.menuItem'])
            ->where('status', 'completed')
            ->whereHas('orderItems', function ($query) {
                $query->whereHas('menuItem', function ($q) {
                    $q->whereBetween('category_id', [4, 7]);
                });
            })
            ->orderBy('finished_at', 'desc')
            ->take(20)
            ->get();

        return Inertia::render('Bar/BarDashboard', [
            'orders' => $activeOrders,
            'completedOrders' => $completedOrders
        ]);
    }

    public function startOrder(Request $request)
    {
        $order = Order::findOrFail($request->order_id);
        $finishedAt = now();
        
        $order->update([
            'started_at' => $finishedAt,
            'status' => 'in_progress'
        ]);
        
        return response()->json([
            'message' => 'Order started',
            'time' => $finishedAt->toISOString()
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