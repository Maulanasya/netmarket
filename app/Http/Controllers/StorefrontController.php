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
        return Inertia::render('Storefront/Home', [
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
        // Ambil data produk berdasarkan slug lengkap dengan relasi kategori, varian, dan ulasan beserta data user-nya
        $product = Product::where('slug', $slug)
            ->with(['category', 'variants', 'reviews.user'])
            ->firstOrFail();

        // Ambil produk terkait dalam kategori yang sama (maksimal 4 item)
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