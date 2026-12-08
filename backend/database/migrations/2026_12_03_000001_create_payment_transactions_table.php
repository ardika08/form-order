<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('payment_transactions', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('order_id')->constrained()->cascadeOnDelete();
            $table->string('provider')->default('MIDTRANS');
            $table->string('transaction_id')->nullable()->index();
            $table->string('transaction_status')->nullable();
            $table->string('payment_type')->default('QRIS');
            $table->decimal('gross_amount', 12, 2);
            $table->string('status_code')->nullable();
            $table->timestamp('settlement_time')->nullable();
            $table->json('raw_payload')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('payment_transactions');
    }
};
