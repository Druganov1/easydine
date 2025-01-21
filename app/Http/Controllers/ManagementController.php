<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Inertia\Inertia;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Reservation;
use App\Models\MenuCategory;
use App\Models\MenuItem;
use App\Models\Receipt;

class ManagementController extends Controller
{
    public function index(Request $request)
    {
        $timeframe = $request->input('timeframe', 'today');

        // Get the date range based on timeframe
        $startDate = match($timeframe) {
            'today' => now()->startOfDay(),
            'week' => now()->startOfWeek(),
            'month' => now()->startOfMonth(),
            'year' => now()->startOfYear(),
            default => now()->startOfDay(),
        };

        // Get orders within the timeframe
        $orders = Order::where('created_at', '>=', $startDate)
                      ->with('orderItems.menuItem')
                      ->get();


        // Calculate total orders and revenue
        $totalOrders = $orders->count();
        $totalRevenue = $orders->sum('total_price');

        // Get popular dishes - fixed query
        $popularDishes = OrderItem::join('orders', 'order_items.order_id', '=', 'orders.id')
            ->where('orders.created_at', '>=', $startDate)
            ->select(
                'order_items.menu_item_id',
                \DB::raw('SUM(order_items.quantity) as total_ordered')
            )
            ->with(['menuItem' => function ($query) {
                $query->select('id', 'name', \DB::raw('CAST(price AS FLOAT) as price'));
            }])
            ->groupBy('order_items.menu_item_id')
            ->orderByDesc('total_ordered')
            ->limit(5)
            ->get();

        // Transform the data to ensure price is a number
        $popularDishes = $popularDishes->map(function ($dish) {
            if ($dish->menuItem) {
                $dish->menuItem->price = (float) $dish->menuItem->price;
            }
            return $dish;
        });

        return Inertia::render('Admin/Dashboard', [
            'statistics' => [
                'totalOrders' => $totalOrders,
                'totalRevenue' => $totalRevenue,
                'timeframe' => $timeframe,
                'popularDishes' => $popularDishes,
            ]
        ]);
    }
}
