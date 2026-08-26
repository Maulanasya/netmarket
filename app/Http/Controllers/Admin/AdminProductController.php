<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class AdminProductController extends Controller
{
    /**
     * Menampilkan daftar seluruh produk dan kategori untuk panel admin.
     */
    public function index(): Response
    {
        $products = Product::with(['category', 'variants'])->latest()->get();
        
        // Kalkulasi jumlah produk dengan stok menipis (<= 5 unit)
        $lowStockCount = $products->filter(function ($product) {
            $totalStock = $product->variants->count() > 0 ? $product->variants->sum('stock') : $product->stock;
            return $totalStock <= 5;
        })->count();

        return Inertia::render('Admin/Products/Index', [
            'products' => $products,
            'categories' => Category::all(),
            'lowStockCount' => $lowStockCount,
        ]);
    }

    /**
     * Menyimpan data produk baru beserta variannya ke dalam database.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'category_id' => 'required|exists:categories,id',
            'title' => 'required|string|max:255',
            'price' => 'nullable|numeric',
            'original_price' => 'nullable|numeric',
            'stock' => 'required|integer',
            'discount_percent' => 'nullable|integer',
            'image_url' => 'nullable|string',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
            'description' => 'nullable|string',
            'specs' => 'nullable',
            'variants' => 'nullable|array',
            'variants.*.variant_name' => 'required_with:variants|string',
            'variants.*.price' => 'required_with:variants|numeric',
            'variants.*.stock' => 'required_with:variants|integer',
        ]);

        // Cek validasi keberadaan varian produk
        $hasVariants = $request->has('variants') && collect($request->variants)->filter(fn($v) => !empty($v['variant_name']))->count() > 0;

        if ($hasVariants) {
            $validated['price'] = null; 
            $validated['stock'] = collect($request->variants)->sum('stock');
        }

        // Pengelolaan gambar produk (mendukung URL eksternal atau unggah berkas lokal)
        $imageUrl = $request->image_url;
        if ($request->hasFile('image')) {
            $file = $request->file('image');
            $filename = time() . '_' . Str::slug(pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME)) . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('storage/products'), $filename);
            $imageUrl = '/storage/products/' . $filename;
        }

        // Decode specs jika dikirim dalam bentuk JSON string dari FormData
        if (isset($validated['specs']) && is_string($validated['specs'])) {
            $validated['specs'] = json_decode($validated['specs'], true);
        }

        $validated['image_url'] = $imageUrl;
        $validated['slug'] = Str::slug($validated['title']) . '-' . Str::random(5);
        unset($validated['image'], $validated['variants']);

        $product = Product::create($validated);

        // Simpan data varian produk jika ada
        if ($hasVariants) {
            foreach ($request->variants as $variant) {
                if (!empty($variant['variant_name'])) {
                    $product->variants()->create($variant);
                }
            }
        }

        return redirect()->back()->with('success', 'Produk dan varian berhasil ditambahkan.');
    }

    /**
     * Memperbarui data produk dan menyinkronkan variannya.
     */
    public function update(Request $request, Product $product)
    {
        $validated = $request->validate([
            'category_id' => 'required|exists:categories,id',
            'title' => 'required|string|max:255',
            'price' => 'nullable|numeric',
            'original_price' => 'nullable|numeric',
            'stock' => 'required|integer',
            'discount_percent' => 'nullable|integer',
            'image_url' => 'nullable|string',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
            'description' => 'nullable|string',
            'specs' => 'nullable',
            'variants' => 'nullable|array',
            'variants.*.variant_name' => 'required_with:variants|string',
            'variants.*.price' => 'required_with:variants|numeric',
            'variants.*.stock' => 'required_with:variants|integer',
        ]);

        $hasVariants = $request->has('variants') && collect($request->variants)->filter(fn($v) => !empty($v['variant_name']))->count() > 0;

        if ($hasVariants) {
            $validated['price'] = null; 
            $validated['stock'] = collect($request->variants)->sum('stock');
        }

        // Pertahankan gambar lama jika tidak ada pembaruan gambar
        $imageUrl = $request->image_url ?: $product->image_url;
        if ($request->hasFile('image')) {
            $file = $request->file('image');
            $filename = time() . '_' . $file->getClientOriginalName();
            $file->move(public_path('storage/products'), $filename);
            $imageUrl = '/storage/products/' . $filename;
        }

        // Decode specs jika dikirim dalam bentuk JSON string dari FormData
        if (isset($validated['specs']) && is_string($validated['specs'])) {
            $validated['specs'] = json_decode($validated['specs'], true);
        }

        $validated['image_url'] = $imageUrl;
        
        // Perbarui slug jika judul produk mengalami perubahan
        if ($validated['title'] !== $product->title) {
            $validated['slug'] = Str::slug($validated['title']) . '-' . Str::random(5);
        }
        
        unset($validated['image'], $validated['variants']);

        $product->update($validated);

        // Sinkronisasi varian: hapus data lama dan masukkan data baru
        $product->variants()->delete();
        if ($hasVariants) {
            foreach ($request->variants as $variant) {
                if (!empty($variant['variant_name'])) {
                    $product->variants()->create($variant);
                }
            }
        }

        return redirect()->back()->with('success', 'Produk berhasil diperbarui.');
    }

    /**
     * Menghapus produk dari database.
     */
    public function destroy(Product $product)
    {
        $product->delete();
        return redirect()->back()->with('success', 'Produk berhasil dihapus.');
    }
}