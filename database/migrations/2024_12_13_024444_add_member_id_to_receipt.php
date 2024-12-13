<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // This is deprecated, we will instead save the member id to the receipt for now
        Schema::table('orders', function (Blueprint $table) {
            $table->dropForeign(['user_id']);
            $table->dropColumn('user_id');
        });


        // We also need to add the index to the users table
        Schema::table('users', function (Blueprint $table) {
            $table->index('member_id'); // Adding the index
        });


        Schema::table('receipts', function (Blueprint $table) {
            $table->string('member_id')->nullable();
            $table->foreign('member_id')->references('member_id')->on('users')->onDelete('cascade');
        });

    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('receipts', function (Blueprint $table) {
            $table->dropForeign(['member_id']);
            $table->dropColumn('member_id');
        });
    }
};
