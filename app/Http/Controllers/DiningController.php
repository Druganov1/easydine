<?php

namespace App\Http\Controllers;

use App\Models\MenuCategory;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\MenuItem;
use App\Models\Receipt;
use App\Events\OrderCreated;


class DiningController extends Controller
{
    public function newOrderView()
    {
        $menuCategories = MenuCategory::with('menuItems')->get();

        return Inertia::render('Servers/NewOrder', [
            'menuCategories' => $menuCategories
        ]);

    }
    public $order;

    public function createNewOrder(Request $request)
    {


        $validated = $request->validate([
            'tableNumber' => 'required|integer',
            'orderDetails' => 'required|array',
            'orderDetails.*.itemId' => 'required|integer|exists:menu_items,id',
            'orderDetails.*.quantity' => 'required|integer|min:1',
            'guestCount' => 'required|integer|min:1',
        ]);

        $receipt = Receipt::where('table_id', $request->tableNumber)
            ->whereNull('paid_at')
            ->first();


        if (!$receipt) {
            $receipt = Receipt::create([
                'table_id' => $request->tableNumber,
                'member_id' => $request->memberId ?? null,
                'total_price' => $request->price,
                'guest_count' => $request->guestCount,
            ]);
        } else {
            $updateData = [
                'total_price' => $receipt->total_price + $request->price,
            ];

            if ($receipt->guest_count != $request->guestCount) {
                $updateData['guest_count'] = $request->guestCount;
            }

            $receipt->update($updateData);
        }


        $this->order = Order::create([
            'table_number' => $request->tableNumber,
            'total_price' => $request->price,
            'status' => 'pending',
            'customer_remarks' => $request->remarks ?? null,
            'receipt_id' => $receipt->id,
        ]);


        $points = $this->order->total_price * 0.10;


        $orderItems = collect($validated['orderDetails'])->map(function ($orderItem) use ($receipt) {
            return [
                'order_id' => $this->order->id,
                'menu_item_id' => $orderItem['itemId'],
                'quantity' => $orderItem['quantity'],
                'created_at' => now(),
                'updated_at' => now(),
            ];
        })->toArray();

        // Insert all items in a single query
        OrderItem::insert($orderItems);

        $this->order->load(['orderItems.menuItem']);

        OrderCreated::dispatch([
            'order' => $this->order,
        ]);

        if ($request->memberId) {
            $points = $this->order->total_price * 10;
            CustomerController::addPoints($request->memberId, $points);
        }

        return response()->json([
            'message' => 'Bestelling is geplaatst!',
            'order' => $this->order,
            'orderItems' => $orderItems,
            'memberId' => $request->memberId,
        ], 201);
    }


    public function checkExistingReceipt(Request $request){
        $receipt = Receipt::where('table_id', $request->tableNumber)
        ->whereNull('paid_at')
        ->first();


        if (!$receipt) {
            return response()->json([
                'existing' => false,
            ], 200);
        }

        return response()->json([
            'existing' => true,
            'receipt' => $receipt,
        ], 200);
    }

}
