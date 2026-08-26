<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Response;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class AdminDashboardController extends Controller
{
    /**
     * Menampilkan halaman dashboard admin beserta ringkasan statistik.
     */
    public function index(): InertiaResponse
    {
        // Kalkulasi total omset: pembayaran QRIS/E-Wallet atau Transfer yang sudah terverifikasi bukti pembayarannya
        $totalRevenue = Order::where(function($query) {
                $query->where('payment_method', 'LIKE', '%QRIS%')
                      ->orWhere('payment_method', 'LIKE', '%E-Wallet%');
            })
            ->orWhere(function($query) {
                $query->where('payment_method', 'LIKE', '%Transfer%')
                      ->whereNotNull('proof_of_payment');
            })
            ->sum('total_amount');

        return Inertia::render('Admin/Dashboard', [
            'totalRevenue' => $totalRevenue,
            'totalOrders' => Order::count(),
            'totalProducts' => Product::count(),
            'recentOrders' => Order::with(['orderItems', 'user'])->latest()->take(10)->get(),
        ]);
    }

    /**
     * Memperbarui status pesanan dan nomor resi pengiriman oleh admin.
     */
    public function updateOrderStatus(Request $request, Order $order)
    {
        $validated = $request->validate([
            'order_status' => 'required|string|in:pending,new,processing,shipping,completed',
            'tracking_number' => 'nullable|string|max:255',
        ]);

        // Aturan 1: Pertahankan nomor resi yang sudah ada demi keamanan data logistik
        $trackingNumberToSave = $order->tracking_number;
        if (empty($order->tracking_number)) {
            if (!empty($validated['tracking_number'])) {
                $trackingNumberToSave = $validated['tracking_number'];
            }
        }

        // Aturan 2: Validasi ketat agar status pengiriman tidak dapat diubah jika nomor resi masih kosong
        if (empty($trackingNumberToSave) && in_array($validated['order_status'], ['shipping', 'completed'])) {
            return back()->withErrors(['tracking_number' => 'Nomor resi wajib diisi terlebih dahulu sebelum mengubah status pengiriman!']);
        }

        $order->update([
            'order_status' => $validated['order_status'],
            'tracking_number' => $trackingNumberToSave,
        ]);

        return back()->with('success', 'Status pesanan dan nomor resi berhasil diperbarui!');
    }

    /**
     * Mengekspor laporan penjualan ke dalam format file Excel (.xls).
     */
    public function exportReport(Request $request)
    {
        $orders = Order::with('orderItems')->latest()->get();
        $filename = 'Laporan_Penjualan_NetMarket_' . date('Y-m-d') . '.xls';

        $html = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">';
        $html .= '<head><meta charset="UTF-8"></head>';
        $html .= '<body>';
        $html .= '<h2 style="text-align: center;">Laporan Penjualan NetMarket</h2>';
        $html .= '<table border="1">';
        
        // Header Tabel Laporan
        $html .= '<tr style="background-color: #0284c7; color: #ffffff; font-weight: bold;">';
        $html .= '<th>ID Order</th>';
        $html .= '<th>No. Order</th>';
        $html .= '<th>Nama Customer</th>';
        $html .= '<th>Kurir</th>';
        $html .= '<th>Metode Bayar</th>';
        $html .= '<th>Status Bayar</th>';
        $html .= '<th>Status Pesanan</th>';
        $html .= '<th>Total (IDR)</th>';
        $html .= '<th>Tanggal</th>';
        $html .= '</tr>';

        // Baris Data Transaksi
        foreach ($orders as $order) {
            $html .= '<tr>';
            $html .= '<td>' . $order->id . '</td>';
            $html .= '<td>' . $order->order_number . '</td>';
            $html .= '<td>' . htmlspecialchars($order->customer_name) . '</td>';
            $html .= '<td>' . htmlspecialchars($order->shipping_courier) . '</td>';
            $html .= '<td>' . htmlspecialchars($order->payment_method) . '</td>';
            $html .= '<td>' . $order->payment_status . '</td>';
            $html .= '<td>' . $order->order_status . '</td>';
            $html .= '<td>' . $order->total_amount . '</td>';
            $html .= '<td>' . $order->created_at . '</td>';
            $html .= '</tr>';
        }

        $html .= '</table>';
        $html .= '</body>';
        $html .= '</html>';

        return response($html, 200, [
            "Content-Type" => "application/vnd.ms-excel",
            "Content-Disposition" => "attachment; filename=$filename",
            "Pragma" => "no-cache",
            "Cache-Control" => "must-revalidate, post-check=0, pre-check=0",
            "Expires" => "0"
        ]);
    }
}