<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\PaymentTransaction;
use App\Models\ProductPackage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;

class OrderController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'customer.name' => ['required', 'string', 'max:120'],
            'customer.whatsapp' => ['required', 'string', 'max:30'],
            'customer.email' => ['required', 'email', 'max:255'],
            'items' => ['required', 'array', 'min:1'],
            'items.*.package_id' => ['required', 'integer', 'exists:product_packages,id'],
            'items.*.quantity' => ['required', 'integer', 'min:1', 'max:99'],
        ]);

        $order = DB::transaction(function () use ($data): Order {
            $subtotal = 0;
            $items = [];

            foreach ($data['items'] as $requestedItem) {
                $package = ProductPackage::query()->with('product')->lockForUpdate()->findOrFail($requestedItem['package_id']);
                $quantity = $requestedItem['quantity'];

                if ($package->status !== 'ACTIVE' || $package->product->status !== 'ACTIVE' || $package->stock < $quantity) {
                    abort(422, "Paket {$package->name} tidak tersedia.");
                }

                $lineTotal = $package->price * $quantity;
                $subtotal += $lineTotal;
                $items[] = compact('package', 'quantity', 'lineTotal');
            }

            $order = Order::create([
                'invoice_number' => 'INV-'.now()->format('YmdHis').'-'.Str::upper(Str::random(5)),
                'customer_name' => $data['customer']['name'],
                'customer_whatsapp' => $data['customer']['whatsapp'],
                'customer_email' => $data['customer']['email'],
                'subtotal' => $subtotal,
                'total_amount' => $subtotal,
                'payment_status' => 'PENDING',
                'order_status' => 'WAITING_PAYMENT',
            ]);

            foreach ($items as $item) {
                $package = $item['package'];
                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $package->product_id,
                    'package_id' => $package->id,
                    'product_name' => $package->product->name,
                    'package_name' => $package->name,
                    'duration_label' => $package->duration_label,
                    'unit_price' => $package->price,
                    'quantity' => $item['quantity'],
                    'line_total' => $item['lineTotal'],
                ]);
            }

            return $order->load('items');
        });

        $payment = $this->createQrisPayment($order);

        return response()->json(['order' => $order, 'payment' => $payment], 201);
    }

    public function payment(string $invoiceNumber): JsonResponse
    {
        $order = Order::query()->where('invoice_number', $invoiceNumber)->with('items')->firstOrFail();

        return response()->json(['invoice' => $order->invoice_number, 'total_amount' => $order->total_amount, 'payment_status' => $order->payment_status, 'order_status' => $order->order_status, 'expires_at' => $order->payment_expires_at, 'items' => $order->items]);
    }

    public function webhook(Request $request): JsonResponse
    {
        $payload = $request->validate([
            'order_id' => ['required', 'string'],
            'status_code' => ['required', 'string'],
            'gross_amount' => ['required'],
            'signature_key' => ['required', 'string'],
            'transaction_status' => ['required', 'string'],
            'transaction_id' => ['nullable', 'string'],
            'payment_type' => ['nullable', 'string'],
            'settlement_time' => ['nullable', 'date'],
        ]);
        $serverKey = (string) config('midtrans.server_key');
        $signature = hash('sha512', $payload['order_id'].$payload['status_code'].$payload['gross_amount'].$serverKey);

        abort_unless(hash_equals($signature, $payload['signature_key']), 403, 'Signature Midtrans tidak valid.');

        DB::transaction(function () use ($payload): void {
            $order = Order::query()->where('midtrans_order_id', $payload['order_id'])->lockForUpdate()->firstOrFail();
            abort_unless((float) $order->total_amount === (float) $payload['gross_amount'], 422, 'Nominal pembayaran tidak cocok.');

            PaymentTransaction::updateOrCreate(['transaction_id' => $payload['transaction_id'] ?? $payload['order_id']], [
                'order_id' => $order->id,
                'transaction_status' => $payload['transaction_status'],
                'payment_type' => $payload['payment_type'] ?? 'QRIS',
                'gross_amount' => $payload['gross_amount'],
                'status_code' => $payload['status_code'],
                'settlement_time' => $payload['settlement_time'] ?? null,
                'raw_payload' => $payload,
            ]);

            if (in_array($payload['transaction_status'], ['settlement', 'capture'], true) && $order->payment_status !== 'PAID') {
                foreach ($order->items()->lockForUpdate()->get() as $item) {
                    ProductPackage::query()->whereKey($item->package_id)->decrement('stock', $item->quantity);
                }
                $order->update(['payment_status' => 'PAID', 'order_status' => 'PAID', 'paid_at' => now(), 'midtrans_transaction_id' => $payload['transaction_id'] ?? null]);
            }
        });

        return response()->json(['message' => 'Webhook diproses.']);
    }

    private function createQrisPayment(Order $order): array
    {
        $serverKey = config('midtrans.server_key');
        abort_unless($serverKey, 503, 'Midtrans belum dikonfigurasi.');
        $midtransOrderId = $order->invoice_number;
        $baseUrl = config('midtrans.is_production') ? 'https://api.midtrans.com' : 'https://api.sandbox.midtrans.com';

        $response = Http::withBasicAuth($serverKey, '')->acceptJson()->post("{$baseUrl}/v2/charge", [
            'payment_type' => 'gopay',
            'transaction_details' => ['order_id' => $midtransOrderId, 'gross_amount' => (int) $order->total_amount],
            'customer_details' => ['first_name' => $order->customer_name, 'email' => $order->customer_email, 'phone' => $order->customer_whatsapp],
            'item_details' => $order->items->map(fn (OrderItem $item): array => ['id' => (string) $item->package_id, 'price' => (int) $item->unit_price, 'quantity' => $item->quantity, 'name' => Str::limit($item->product_name.' '.$item->package_name, 50, '')])->all(),
            'qris' => ['acquirer' => 'gopay'],
        ]);

        if ($response->failed()) {
            report(new \RuntimeException('Midtrans QRIS request failed: '.$response->body()));
            abort(502, 'Tidak dapat membuat pembayaran QRIS.');
        }

        $payload = $response->json();
        $order->update(['midtrans_order_id' => $midtransOrderId, 'payment_expires_at' => data_get($payload, 'expiry_time')]);
        PaymentTransaction::create(['order_id' => $order->id, 'transaction_id' => data_get($payload, 'transaction_id'), 'transaction_status' => data_get($payload, 'transaction_status'), 'payment_type' => 'QRIS', 'gross_amount' => $order->total_amount, 'status_code' => data_get($payload, 'status_code'), 'raw_payload' => $payload]);

        return ['provider' => 'MIDTRANS', 'type' => 'QRIS', 'status' => data_get($payload, 'transaction_status'), 'qr_url' => collect(data_get($payload, 'actions', []))->firstWhere('name', 'generate-qr-code')['url'] ?? null, 'actions' => data_get($payload, 'actions', []), 'expires_at' => data_get($payload, 'expiry_time')];
    }
}
