<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\User;

class CustomerController extends Controller
{
    public function points(){

        return Inertia::render('Customer/Points');
    }

    static public function addPoints($memberId, $points)
    {
        $user = User::where('member_id', $memberId)->first();
        $user->update([
            'points' => $user->points + floor($points)
        ]);

    }

    static public function setPoints($memberId, $points)
    {
        $user = User::where('member_id', $memberId)->first();
        $user->update([
            'points' =>  $points
        ]);
    }



    public function checkMemberId(Request $request)
    {


        $user = User::where('member_id', $request->memberId)->first();

        return response()->json([
            'valid' => $user ? true : false,
        ]);
    }
}
