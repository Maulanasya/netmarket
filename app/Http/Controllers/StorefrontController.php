<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Inertia\Inertia;
use Inertia\Response;

class StorefrontController extends Controller
{
    /**
     * Menampilkan halaman utama storefront beserta data kategori dan produk unggulan.
     */
    public function index(): Response
    {
        // 2 produk unggulan / terlaris untuk slider utama
        $sliderProducts = Product::where('is_featured', true)
            ->with(['category', 'variants'])
            ->orderBy('reviews_count', 'desc')
            ->take(2)
            ->get();

        // Fallback jika belum ada yang di-featured, 2 produk teratas
        if ($sliderProducts->isEmpty()) {
            $sliderProducts = Product::with(['category', 'variants'])->take(2)->get();
        }

        return Inertia::render('Storefront/Home', [
            'sliderProducts' => $sliderProducts,
            'categories' => Category::all(),
            'flashSaleProducts' => Product::where('is_flash_sale', true)->with(['category', 'variants'])->get(),
            'featuredProducts' => Product::where('is_featured', true)->with(['category', 'variants'])->get(),
            'allProducts' => Product::with(['category', 'variants'])->latest()->get(),
        ]);
    }

    /**
     * Menampilkan halaman detail produk spesifik beserta ulasan dan produk terkait.
     */
    public function show(string $slug): Response
    {
        $product = Product::where('slug', $slug)
            ->with(['category', 'variants', 'reviews.user'])
            ->firstOrFail();

        $relatedProducts = Product::where('category_id', $product->category_id)
            ->where('id', '!=', $product->id)
            ->with(['category', 'variants'])
            ->take(4)
            ->get();

        return Inertia::render('Storefront/ProductDetail', [
            'product' => $product,
            'relatedProducts' => $relatedProducts,
        ]);
    }
}