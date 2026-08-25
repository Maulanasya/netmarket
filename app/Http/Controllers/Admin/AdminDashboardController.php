<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AdminDashboardController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Dashboard', [
            'totalRevenue' => Order::where('payment_status', 'paid')->sum('total_amount'),
            'totalOrders' => Order::count(),
            'totalProducts' => Product::count(),
            'recentOrders' => Order::with('orderItems.product')->latest()->take(10)->get(),
        ]);
    }

    public function updateOrderStatus(Request $request, Order $order)
    {
        $request->validate([
            'order_status' => 'required|string|in:pending,new,processing,shipping,completed',
        ]);

        $order->update([
            'order_status' => $request->order_status,
        ]);

        return back()->with('success', 'Status pesanan berhasil diperbarui!');
    }
}