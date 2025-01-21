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
use Spatie\LaravelPdf\Facades\Pdf;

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

    public function generateSalesReport(Request $request)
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

        // Calculate statistics
        $totalOrders = $orders->count();
        $totalRevenue = $orders->sum('total_price');
        $totalGuests = Receipt::where('created_at', '>=', $startDate)->sum('guest_count');

        // Get popular dishes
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

        // Get sales by category
        $categoryStats = OrderItem::join('orders', 'order_items.order_id', '=', 'orders.id')
            ->join('menu_items', 'order_items.menu_item_id', '=', 'menu_items.id')
            ->join('menu_categories', 'menu_items.category_id', '=', 'menu_categories.id')
            ->where('orders.created_at', '>=', $startDate)
            ->select(
                'menu_categories.name as category_name',
                \DB::raw('SUM(order_items.quantity) as items_sold'),
                \DB::raw('SUM(order_items.quantity * menu_items.price) as revenue')
            )
            ->groupBy('menu_categories.id', 'menu_categories.name')
            ->orderByDesc('revenue')
            ->get();

        // Get period label in Dutch
        $periodLabel = match($timeframe) {
            'today' => 'Vandaag',
            'week' => 'Deze Week',
            'month' => 'Deze Maand',
            'year' => 'Dit Jaar',
            default => 'Vandaag',
        };

        return Pdf::view('pdf_templates.sales_report', [
            'period' => $periodLabel,
            'totalOrders' => $totalOrders,
            'totalRevenue' => $totalRevenue,
            'totalGuests' => $totalGuests,
            'popularDishes' => $popularDishes,
            'categoryStats' => $categoryStats,
        ])->name('sales-report.pdf');
    }
}
