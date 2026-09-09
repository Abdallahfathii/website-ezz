<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProductResource;
use App\Models\Product;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    /**
     * List active products.
     *
     * Filters: ?category={slug}&featured=1&search={text}&sort={price_asc|price_desc|newest}&per_page={n}
     */
    public function index(Request $request)
    {
        $products = Product::query()
            ->active()
            ->with(['category', 'images'])
            ->when($request->query('category'), function ($query, string $slug) {
                $query->whereHas('category', fn ($q) => $q->where('slug', $slug));
            })
            ->when($request->boolean('featured'), fn ($query) => $query->where('is_featured', true))
            ->when($request->query('search'), function ($query, string $search) {
                $query->where('name', 'like', '%'.trim($search).'%');
            })
            ->when($request->query('sort'), function ($query, string $sort) {
                match ($sort) {
                    'price_asc' => $query->orderByRaw('COALESCE(sale_price, price) ASC'),
                    'price_desc' => $query->orderByRaw('COALESCE(sale_price, price) DESC'),
                    'newest' => $query->latest(),
                    default => $query->latest(),
                };
            }, fn ($query) => $query->latest())
            ->paginate((int) $request->query('per_page', 12));

        return ProductResource::collection($products);
    }

    public function show(string $slug)
    {
        $product = Product::query()
            ->active()
            ->with(['category', 'images', 'variants'])
            ->where('slug', $slug)
            ->firstOrFail();

        return new ProductResource($product);
    }
}