<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class OrderController extends Controller
{
    public function index(): Response
    {
        $orders = Order::where('user_id', Auth::id())
            ->with('orderItems.product')
            ->latest()
            ->get();

        return Inertia::render('Storefront/OrderIndex', [
            'orders' => $orders
        ]);
    }

    public function track($id): Response
    {
        $order = Order::where('user_id', Auth::id())
            ->with('orderItems.product')
            ->findOrFail($id);

        return Inertia::render('Storefront/OrderTrack', [
            'order' => $order
        ]);
    }
}