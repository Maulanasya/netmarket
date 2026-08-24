<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\UserAddress;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class CheckoutController extends Controller
{
    public function index(): Response
    {
        $addresses = Auth::check() 
            ? UserAddress::where('user_id', Auth::id())->latest()->get()
            : [];

        return Inertia::render('Storefront/Checkout', [
            'savedAddresses' => $addresses,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'customer_name' => 'required|string|max:255',
            'customer_phone' => 'required|string|max:20',
            'customer_email' => 'required|email|max:255',
            'shipping_address' => 'required|string',
            'shipping_courier' => 'required|string',
            'payment_method' => 'required|string',
            'cart' => 'required|array|min:1',
            'subtotal' => 'required|numeric',
            'shipping_cost' => 'required|numeric',
            'total_amount' => 'required|numeric',
        ]);

        $orderNumber = 'ORD-' . strtoupper(Str::random(8));

        $order = Order::create([
            'order_number' => $orderNumber,
            'user_id' => Auth::id() ?? null,
            'customer_name' => $validated['customer_name'],
            'customer_phone' => $validated['customer_phone'],
            'customer_email' => $validated['customer_email'],
            'shipping_address' => $validated['shipping_address'],
            'shipping_courier' => $validated['shipping_courier'],
            'payment_method' => $validated['payment_method'],
            'payment_status' => 'pending',
            'order_status' => 'new',
            'subtotal' => $validated['subtotal'],
            'shipping_cost' => $validated['shipping_cost'],
            'total_amount' => $validated['total_amount'],
        ]);

        foreach ($validated['cart'] as $item) {
            OrderItem::create([
                'order_id' => $order->id,
                'product_id' => $item['id'],
                'product_title' => $item['title'],
                'price' => $item['price'],
                'quantity' => $item['quantity'],
                'subtotal' => $item['price'] * $item['quantity'],
            ]);
        }

        return redirect()->route('order.success', ['orderNumber' => $orderNumber]);
    }

    public function success(string $orderNumber): Response
    {
        $order = Order::where('order_number', $orderNumber)->with('orderItems')->firstOrFail();

        return Inertia::render('Storefront/OrderSuccess', [
            'order' => $order,
        ]);
    }
}