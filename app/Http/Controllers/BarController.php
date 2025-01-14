<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Order;
use App\Models\Drink;
use App\Models\MenuItem;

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

    public function inventory()
    {
        $drinks = MenuItem::whereIn('category_id', [4, 5, 6, 7])
            ->with('category')
            ->get()
            ->map(function ($drink) {
                return [
                    'id' => $drink->id,
                    'name' => $drink->name,
                    'category' => $drink->category->name,
                    'price' => (float) $drink->price,
                    'stock' => $drink->in_stock,
                    'description' => $drink->description,
                    'contains_alcohol' => $drink->contains_alcohol
                ];
            });

        return Inertia::render('Bar/BarInventory', [
            'drinks' => $drinks
        ]);
    }

    public function updateInventory(Request $request)
    {
        $inventory = $request->validate([
            'inventory' => 'required|array',
            'inventory.*.id' => 'required|exists:menu_items,id',
            'inventory.*.stock' => 'required|integer|min:0',
        ]);

        foreach ($inventory['inventory'] as $item) {
            MenuItem::where('id', $item['id'])->update([
                'in_stock' => $item['stock']
            ]);
        }

        return redirect()->back()->with('success', 'Voorraad succesvol bijgewerkt');
    }
} 