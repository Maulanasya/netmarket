<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Inertia\Inertia;
use Inertia\Response;

class StorefrontController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Storefront/Home', [
            'categories' => Category::all(),
            'flashSaleProducts' => Product::where('is_flash_sale', true)->with('category')->get(),
            'featuredProducts' => Product::where('is_featured', true)->with('category')->get(),
            'allProducts' => Product::with('category')->latest()->get(),
        ]);
    }

    public function show(string $slug): Response
    {
        $product = Product::where('slug', $slug)->with('category')->firstOrFail();

        // Mengambil produk rekomendasi dari kategori yang sama
        $relatedProducts = Product::where('category_id', $product->category_id)
            ->where('id', '!=', $product->id)
            ->with('category')
            ->take(4)
            ->get();

        return Inertia::render('Storefront/ProductDetail', [
            'product' => $product,
            'relatedProducts' => $relatedProducts,
        ]);
    }
}