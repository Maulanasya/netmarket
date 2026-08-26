import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { 
    Truck, 
    ArrowLeft, 
    MapPin, 
    Package, 
    CreditCard, 
    Clock, 
    CheckCircle, 
    Navigation, 
    Receipt 
} from 'lucide-react';
import StorefrontLayout from '@/Layouts/StorefrontLayout';

export default function OrderTrack({ auth, order }) {
    // Format angka ke mata uang Rupiah
    const formatRupiah = (val) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val || 0);
    };

    return (
        <StorefrontLayout auth={auth} title={`Lacak Pesanan #${order.id}`} showCartButton={false} showLogoutButton={false}>
            <div className="max-w-4xl mx-auto space-y-6 font-sans">
                
                {/* Navigasi Kembali ke Daftar Pesanan */}
                <div className="mb-2">
                    <Link 
                        href="/my-orders" 
                        className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 font-heading font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-full border border-slate-200 shadow-xs transition duration-300 group"
                    >
                        <ArrowLeft className="w-4 h-4 text-sky-600 transition-transform group-hover:-translate-x-1" /> 
                        <span>Kembali ke Daftar Pesanan</span>
                    </Link>
                </div>

                {/* Kontainer Utama Pelacakan */}
                <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
                    
                    {/* Header Informasi ID Order */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                        <div>
                            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Live Tracking Kurir Kargo</div>
                            <h1 className="text-lg font-heading font-black text-slate-900 mt-0.5 flex items-center gap-2">
                                <span>Order ID: #{order.id}</span>
                                <span className="text-sky-600 font-mono text-sm font-normal">({order.order_number})</span>
                            </h1>
                        </div>
                        <div className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 border border-blue-200 px-4 py-1.5 rounded-full text-xs font-bold">
                            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" /> 
                            <span>Kurir Menuju Lokasi Anda</span>
                        </div>
                    </div>

                    {/* Peta Integrasi Google Maps */}
                    <div className="relative w-full h-72 bg-slate-100 rounded-3xl overflow-hidden shadow-inner border border-slate-200">
                        <iframe
                            title="Google Maps Alamat Tujuan"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            loading="lazy"
                            allowFullScreen
                            src={`https://maps.google.com/maps?q=${encodeURIComponent(order.shipping_address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                        />
                    </div>

                    {/* Kotak Informasi Ringkas Pengiriman */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1">
                            <div className="flex items-center gap-1.5 text-slate-400 uppercase font-bold text-[10px]">
                                <Clock className="w-3.5 h-3.5 text-sky-600" />
                                <span>Estimasi Tiba</span>
                            </div>
                            <div className="font-heading font-black text-slate-900 text-sm">18 Menit Lagi</div>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1">
                            <div className="flex items-center gap-1.5 text-slate-400 uppercase font-bold text-[10px]">
                                <Truck className="w-3.5 h-3.5 text-blue-600" />
                                <span>Status Perjalanan</span>
                            </div>
                            <div className="font-heading font-black text-blue-600 text-sm">Kurir Dalam Perjalanan</div>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1">
                            <div className="flex items-center gap-1.5 text-slate-400 uppercase font-bold text-[10px]">
                                <MapPin className="w-3.5 h-3.5 text-rose-600" />
                                <span>Alamat Tujuan</span>
                            </div>
                            <div className="font-bold text-slate-800 truncate">{order.shipping_address}</div>
                        </div>
                    </div>

                    {/* Rincian Produk Pesanan */}
                    <div className="space-y-3 pt-4 border-t border-slate-100">
                        <div className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                            <Package className="w-4 h-4 text-sky-600" /> 
                            <span>Rincian Produk Pesanan</span>
                        </div>
                        <div className="space-y-2">
                            {order.order_items && order.order_items.map(item => (
                                <div key={item.id} className="flex items-center justify-between text-xs bg-slate-50 p-3.5 rounded-2xl border border-slate-100 gap-3">
                                    <div className="flex-1 min-w-0">
                                        <div className="font-bold text-slate-800 truncate">{item.product_title}</div>
                                        <div className="text-[11px] text-slate-500 mt-0.5">
                                            {item.quantity} pcs x {formatRupiah(item.price)}
                                        </div>
                                    </div>
                                    <div className="font-extrabold text-slate-900">{formatRupiah(item.subtotal)}</div>
                                </div>
                            ))}
                        </div>

                        {/* Metode Pembayaran & Total Tagihan */}
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 pt-3 px-1 text-xs font-bold text-slate-700 border-t border-slate-100">
                            <div className="flex items-center gap-1.5">
                                <CreditCard className="w-4 h-4 text-slate-500" />
                                <span>Metode Pembayaran: <span className="text-sky-600 font-normal">{order.payment_method}</span></span>
                            </div>
                            <span className="text-sm font-black text-slate-900 flex items-center gap-1.5">
                                <Receipt className="w-4 h-4 text-sky-600" />
                                <span>Total Tagihan: <span className="text-sky-600">{formatRupiah(order.total_amount)}</span></span>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </StorefrontLayout>
    );
}