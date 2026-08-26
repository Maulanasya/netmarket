<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\StorefrontController;
use App\Http\Controllers\CheckoutController;
use App\Http\Controllers\AddressController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\Admin\AdminDashboardController;
use App\Http\Controllers\Admin\AdminProductController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia; 

/*
|--------------------------------------------------------------------------
| Web Routes Frontend / Storefront
|--------------------------------------------------------------------------
*/

Route::get('/', [StorefrontController::class, 'index'])->name('home');
Route::get('/product/{slug}', [StorefrontController::class, 'show'])->name('product.show');

// Proses Checkout & Pembayaran
Route::get('/checkout', [CheckoutController::class, 'index'])->name('checkout.index');
Route::post('/checkout', [CheckoutController::class, 'store'])->name('checkout.store');
Route::get('/order-success/{orderNumber}', [CheckoutController::class, 'success'])->name('order.success');

// Halaman Keranjang Belanja
Route::get('/cart', function () {
    return Inertia::render('Storefront/Cart');
})->middleware(['auth'])->name('cart.index');

// Redirect Dashboard Bawaan Laravel ke Beranda Utama
Route::get('/dashboard', function () {
    return redirect()->route('home');
})->middleware(['auth', 'verified'])->name('dashboard');


/*
|--------------------------------------------------------------------------
| Authenticated User Routes (Pelanggan)
|--------------------------------------------------------------------------
*/
Route::middleware(['auth'])->group(function () {
    
    // Manajemen Profil Pengguna
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
    
    // Manajemen Buku Alamat Pengiriman
    Route::post('/addresses', [AddressController::class, 'store'])->name('addresses.store');
    Route::get('/addresses/create', [AddressController::class, 'create'])->name('addresses.create');
    Route::get('/addresses/{id}/edit', [AddressController::class, 'edit'])->name('addresses.edit');
    Route::put('/addresses/{id}', [AddressController::class, 'update'])->name('addresses.update');
    Route::patch('/addresses/{id}/default', [AddressController::class, 'setDefault'])->name('addresses.setDefault');
    Route::delete('/addresses/{id}', [AddressController::class, 'destroy'])->name('addresses.destroy');

    // Riwayat Pesanan & Interaksi Pembeli
    Route::get('/my-orders', [OrderController::class, 'index'])->name('orders.index');
    Route::get('/my-orders/{id}/track', [OrderController::class, 'track'])->name('orders.track');
    Route::post('/my-orders/{order}/upload-proof', [OrderController::class, 'uploadProof'])->name('orders.upload-proof');
    Route::post('/my-orders/{order}/review', [OrderController::class, 'storeReview'])->name('orders.review');
});


/*
|--------------------------------------------------------------------------
| Admin Panel Routes (Dilindungi Middleware Auth & Admin)
|--------------------------------------------------------------------------
*/
Route::middleware(['auth', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    
    // Dashboard Utama Admin & Statistik Toko
    Route::get('/dashboard', [AdminDashboardController::class, 'index'])->name('dashboard');
    
    // Manajemen Katalog Produk
    Route::get('/products', [AdminProductController::class, 'index'])->name('products.index');
    Route::post('/products', [AdminProductController::class, 'store'])->name('products.store');
    Route::put('/products/{product}', [AdminProductController::class, 'update'])->name('products.update');
    Route::delete('/products/{product}', [AdminProductController::class, 'destroy'])->name('products.destroy');

    // Manajemen Transaksi & Laporan Penjualan
    Route::patch('/orders/{order}/status', [AdminDashboardController::class, 'updateOrderStatus'])->name('orders.update-status');
    Route::get('/orders/export', [AdminDashboardController::class, 'exportReport'])->name('orders.export');
});

// Autentikasi Bawaan Laravel (Breeze)
require __DIR__.'/auth.php';