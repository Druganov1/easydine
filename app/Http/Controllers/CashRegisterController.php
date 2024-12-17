<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Order;
use App\Models\Receipt;

class CashRegisterController extends Controller
{
    public function getOrder(Request $request){
        try{

            $totalPrice = 0;
            $table_number = $request->tableNumber;

            $receipt = Receipt::where('table_id', $table_number)->unpaid()->firstOrFail();
            $receipt->load('orders.orderItems.menuItem');



            foreach ($receipt->orders as $order) {
                foreach ($order->orderItems as $item) {
                    $itemPrice = $item->menuItem->price * $item->quantity;
                    $totalPrice += $itemPrice;
                }
            }

            return response()->json([
                'success' => true,
                'orders' => $receipt->orders,
                'receipt' => $receipt,
                'totalPrice' => $totalPrice
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Tafel niet gevonden',
            ], 500);
        }
    }

    public function handlePayment(Request $request){
        $method = $request->paymentMethod;
        $receipt_id = $request->receiptId;
        $success = $request->status;


        $receipt = Receipt::findOrFail($receipt_id);

        if($success){
            $receipt->update([
                'paid_at' => now(),
                'payment_type' => $method
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Betaling geslaagd'
            ], 200);
        }

        return response()->json([
            'success' => false,
            'message' => 'Betaling is mislukt'
        ], 500);


    }
}

