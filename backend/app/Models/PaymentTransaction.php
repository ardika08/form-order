<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(['order_id', 'provider', 'transaction_id', 'transaction_status', 'payment_type', 'gross_amount', 'status_code', 'settlement_time', 'raw_payload'])]
class PaymentTransaction extends Model
{
    protected function casts(): array
    {
        return ['gross_amount' => 'decimal:2', 'settlement_time' => 'datetime', 'raw_payload' => 'array'];
    }

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }
}
