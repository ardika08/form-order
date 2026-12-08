<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\ProductController;
use Illuminate\Support\Facades\Route;

Route::get('/products', [ProductController::class, 'index']);
Route::get('/products/{slug}', [ProductController::class, 'show']);
Route::post('/orders', [OrderController::class, 'store']);
Route::get('/orders/{invoiceNumber}/payment', [OrderController::class, 'payment']);
Route::post('/webhooks/midtrans', [OrderController::class, 'webhook']);

Route::post('/admin/auth/login', [AuthController::class, 'login'])->middleware('throttle:login');
Route::middleware('auth:sanctum')->group(function (): void {
    Route::post('/admin/auth/logout', [AuthController::class, 'logout']);
    Route::get('/admin/auth/me', [AuthController::class, 'me']);
});
