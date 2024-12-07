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
        Schema::table('receipts', function (Blueprint $table) {
            // Drop the foreign key constraint
            $table->dropForeign(['employee_id']);

            // Modify the `employee_id` column to make it nullable
            $table->unsignedBigInteger('employee_id')->nullable()->change();

            // Recreate the foreign key, pointing to the `users` table
            $table->foreign('employee_id')->references('id')->on('users')->cascadeOnDelete();

            // Modify other columns
            $table->dateTime('paid_at')->nullable()->change();
            $table->enum('payment_type', ['cash', 'card'])->nullable()->change();
            $table->decimal('total_price', 8, 2)->nullable()->change();

            // Add the new `table_id` column
            $table->integer('table_id');
        });
    }


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('receipts', function (Blueprint $table) {
            $table->dateTime('paid_at')->nullable(false)->change();
            $table->enum('payment_type', ['cash', 'card'])->nullable(false)->change();
            $table->decimal('total_price', 8, 2)->nullable(false)->change();
            $table->dropColumn('table_id');
            $table->integer('employee_id')->nullable(false)->change();
        });
    }
};
