<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\JsonResponse;

class ProductController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(Product::query()->where('status', 'ACTIVE')->with(['packages' => fn ($query) => $query->where('status', 'ACTIVE')])->get());
    }

    public function show(string $slug): JsonResponse
    {
        $product = Product::query()->where('slug', $slug)->where('status', 'ACTIVE')->with(['packages' => fn ($query) => $query->where('status', 'ACTIVE')])->firstOrFail();

        return response()->json($product);
    }
}
