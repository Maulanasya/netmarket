<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Product;
use App\Models\ProductReview;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class OrderController extends Controller
{
    /**
     * Menampilkan daftar riwayat pesanan milik pengguna yang sedang masuk.
     */
    public function index(): Response
    {
        $orders = Order::where('user_id', Auth::id())
            ->with(['orderItems.product', 'reviews']) 
            ->latest()
            ->get();

        return Inertia::render('Storefront/OrderIndex', [
            'orders' => $orders
        ]);
    }

    /**
     * Menampilkan halaman pelacakan GPS real-time untuk pesanan tertentu.
     */
    public function track($id): Response
    {
        $order = Order::where('user_id', Auth::id())
            ->with(['orderItems.product', 'reviews'])
            ->findOrFail($id);

        return Inertia::render('Storefront/OrderTrack', [
            'order' => $order
        ]);
    }

    /**
     * Mengunggah bukti pembayaran transfer bank oleh pelanggan.
     */
    public function uploadProof(Request $request, Order $order)
    {
        // Validasi kepemilikan pesanan demi keamanan akses
        if ($order->user_id !== Auth::id()) {
            abort(403, 'Aksi tidak sah.');
        }

        $request->validate([
            'proof_of_payment' => 'required|image|mimes:jpeg,png,jpg|max:2048',
        ]);

        if ($request->hasFile('proof_of_payment')) {
            $path = $request->file('proof_of_payment')->store('proofs', 'public');
            
            $order->update([
                'proof_of_payment' => $path,
                'payment_status' => 'waiting_verification', // Status menunggu verifikasi admin
            ]);
        }

        return back()->with('success', 'Bukti transfer berhasil diunggah. Menunggu verifikasi Admin.');
    }

    /**
     * Menyimpan ulasan dan rating produk dari pesanan yang sudah selesai.
     */
    public function storeReview(Request $request, Order $order)
    {
        // Validasi otorisasi dan status pesanan (hanya boleh diulas jika pesanan sudah selesai)
        if ($order->user_id !== Auth::id() || $order->order_status !== 'completed') {
            abort(403);
        }

        $validated = $request->validate([
            'product_id' => 'required|exists:products,id',
            'rating' => 'required|integer|min:1|max:5',
            'comment' => 'required|string|max:1000',
        ]);

        // Simpan data ulasan baru ke database
        ProductReview::create([
            'product_id' => $validated['product_id'],
            'user_id' => Auth::id(),
            'order_id' => $order->id,
            'rating' => $validated['rating'],
            'comment' => $validated['comment'],
        ]);

        // Hitung ulang rata-rata rating dan jumlah ulasan produk secara otomatis
        $product = Product::find($validated['product_id']);
        $avgRating = $product->reviews()->avg('rating');
        $reviewsCount = $product->reviews()->count();

        $product->update([
            'rating' => round($avgRating, 2),
            'reviews_count' => $reviewsCount,
        ]);

        return back()->with('success', 'Ulasan berhasil disimpan!');
    }
}