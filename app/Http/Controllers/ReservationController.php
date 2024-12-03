<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Reservation;
use App\Mail\ReservationConfirmation;
use Illuminate\Support\Facades\Mail;


class ReservationController extends Controller
{

    public function create(Request $request)
    {
        // Create a reservation
        $request->validate([
            'firstName' => 'required',
            'lastName' => 'required',
            'email' => 'required|email',
            'phoneNumber' => 'required',
            'guests' => 'required|numeric',
            'timeSlot' => 'required',
            'date' => 'required|date',
        ]);

        $reservationDate = \Carbon\Carbon::createFromFormat('Y-m-d H:i', $request->date . ' ' . $request->timeSlot);

        $fullphone = $request->countryCode . $request->phoneNumber;
        $reservation = Reservation::create([
            'first_name' => $request->firstName,
            'last_name' => $request->lastName,
            'email' => $request->email,
            'phone' => $fullphone,
            'guest_count' => $request->guests,
            'date' => $reservationDate,
        ]);
        Mail::to($reservation->email)->send(new ReservationConfirmation($reservation));

        return response()->json($reservation);
    }

    public function cancel(Request $request)
    {
        // Cancel a reservation
    }

    public function update(Request $request)
    {
        // Update a reservation
    }

    public function timeslots(Request $request)
    {
        $date = $request->date;
        $booked_slots = Reservation::whereDate('date', $date)->pluck('date');
        return response()->json($booked_slots);
    }
}
