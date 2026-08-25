import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Package, Truck, Clock, CheckCircle2, MapPin, ChevronRight, CreditCard, ArrowLeft } from 'lucide-react';
import StorefrontLayout from '@/Layouts/StorefrontLayout';

export default function OrdersIndex({ auth, orders = [] }) {
    const formatRupiah = (val) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val || 0);
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'pending':
            case 'new':
                return <span className="bg-amber-50 text-amber-700 border border-amber-200 px-3 py-1 rounded-full text-[11px] font-bold inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> Menunggu Konfirmasi</span>;
            case 'processing':
                return <span className="bg-sky-50 text-sky-700 border border-sky-200 px-3 py-1 rounded-full text-[11px] font-bold inline-flex items-center gap-1"><Package className="w-3.5 h-3.5" /> Sedang Dikemas</span>;
            case 'shipping':
                return <span className="bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full text-[11px] font-bold inline-flex items-center gap-1"><Truck className="w-3.5 h-3.5" /> Sedang Dikirim (GPS Live)</span>;
            case 'completed':
                return <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 rounded-full text-[11px] font-bold inline-flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> Sudah Sampai</span>;
            default:
                return <span className="bg-slate-50 text-slate-700 px-3 py-1 rounded-full text-[11px] font-bold">{status}</span>;
        }
    };

    return (
        <StorefrontLayout auth={auth} title="Pesanan Saya" showCartButton={false} showLogoutButton={false}>
            <div className="max-w-4xl mx-auto space-y-6 font-sans">
                <div>
                    <Link 
                        href="/" 
                        className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 font-heading font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-full border border-slate-200 shadow-xs transition duration-300 group"
                    >
                        <ArrowLeft className="w-4 h-4 text-sky-600 transition-transform group-hover:-translate-x-1" /> 
                        <span>Kembali ke Beranda</span>
                    </Link>
                </div>

                <div>
                    <h1 className="text-xl sm:text-2xl font-heading font-black text-slate-900 uppercase tracking-tight">
                        Status Pesanan Saya
                    </h1>
                    <p className="text-xs text-slate-500 mt-0.5">Pantau progres pengemasan, rincian produk, dan lacak posisi kurir secara real-time.</p>
                </div>

                {orders.length === 0 ? (
                    <div className="bg-white rounded-[2rem] p-12 text-center border border-slate-200 space-y-3">
                        <Package className="w-12 h-12 text-slate-300 mx-auto" />
                        <div className="text-xs font-bold text-slate-700">Belum ada riwayat pesanan</div>
                        <p className="text-[11px] text-slate-400">Yuk, mulai belanja perangkat jaringan kebutuhanmu!</p>
                        <Link href="/" className="inline-block bg-sky-600 text-white font-bold text-xs px-6 py-2.5 rounded-full uppercase tracking-wider mt-2">
                            Mulai Belanja
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {orders.map(order => {
                            const currentStatus = order.order_status || order.status || 'pending';
                            
                            return (
                                <div 
                                    key={order.id} 
                                    className="bg-white rounded-[2rem] p-6 border border-slate-200 shadow-sm hover:border-sky-400 hover:shadow-md transition duration-300 space-y-4"
                                >
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                                        <div>
                                            <div className="text-xs font-bold text-slate-900 flex items-center gap-2">
                                                <span>Order ID: #{order.id}</span>
                                                <span className="text-slate-300">|</span>
                                                <span className="text-sky-600 font-mono">{order.order_number}</span>
                                            </div>
                                            <div className="text-[11px] text-slate-400 mt-0.5">
                                                Tanggal: {new Date(order.created_at).toLocaleDateString('id-ID', { dateStyle: 'long' })}
                                            </div>
                                        </div>
                                        <div>{getStatusBadge(currentStatus)}</div>
                                    </div>

                                    <div className="space-y-2.5">
                                        <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Rincian Barang:</div>
                                        {order.order_items && order.order_items.map(item => (
                                            <div key={item.id} className="flex items-center justify-between text-xs bg-slate-50 p-3 rounded-2xl border border-slate-100 gap-3">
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

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs text-slate-600">
                                        <div className="flex items-center gap-2 bg-sky-50/50 p-3 rounded-xl border border-sky-100">
                                            <Truck className="w-4 h-4 text-sky-600 shrink-0" />
                                            <span className="truncate">Kurir: <strong className="text-slate-800">{order.shipping_courier}</strong></span>
                                        </div>
                                        <div className="flex items-center gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
                                            <CreditCard className="w-4 h-4 text-slate-500 shrink-0" />
                                            <span className="truncate">Metode: <strong className="text-slate-800">{order.payment_method}</strong></span>
                                        </div>
                                    </div>

                                    <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                                        <div className="text-xs text-slate-600">
                                            Total Tagihan: <strong className="text-sm font-black text-sky-600">{formatRupiah(order.total_amount)}</strong>
                                        </div>
                                        
                                        <div>
                                            {currentStatus === 'shipping' ? (
                                                <Link 
                                                    href={`/my-orders/${order.id}/track`}
                                                    className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-5 py-2.5 rounded-full uppercase tracking-wider flex items-center justify-center gap-2 shadow-md shadow-blue-600/30 transition"
                                                >
                                                    <MapPin className="w-4 h-4" /> Lacak GPS Real-Time <ChevronRight className="w-3.5 h-3.5" />
                                                </Link>
                                            ) : (
                                                <div className="text-xs font-bold text-slate-400 bg-slate-100 px-4 py-2 rounded-full">
                                                    Status: {currentStatus.toUpperCase()}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </StorefrontLayout>
    );
}