<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\Order;

class Receipt extends Model
{
    use HasFactory;

    protected $fillable = ['employee_id', 'table_id', 'total_price', 'payment_type', 'paid_at', 'member_id'];






    public function employee()
    {
        return $this->belongsTo(User::class, 'employee_id');
    }
}

