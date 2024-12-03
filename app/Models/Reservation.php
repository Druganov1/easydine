<?php

namespace App\Models;


use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Reservation extends Model
{
    use HasFactory;

    protected $fillable = ['user_id', 'first_name', 'last_name', 'email', 'phone', 'guest_count', 'time_slot', 'date'];

    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
}
