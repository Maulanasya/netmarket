import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { 
    LayoutDashboard, Package, ArrowLeft, LogOut, 
    TrendingUp, ShoppingBag, Layers, Wifi, Menu, X
} from 'lucide-react';

export default function Dashboard({ totalRevenue, totalOrders, totalProducts, recentOrders = [] }) {
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

    const formatRupiah = (val) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val || 0);
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-800 flex flex-col md:flex-row selection:bg-sky-500 selection:text-white">
            <Head title="Panel Manajemen - NetMarket Admin" />

            <div className="md:hidden bg-[#0A1128] text-white p-4 flex items-center justify-between shadow-md">
                <div className="flex items-center gap-2">
                    <Wifi className="w-5 h-5 text-sky-400" />
                    <span className="font-heading font-black text-sm">NETMARKET ADMIN</span>
                </div>
                <button onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)} className="p-2 bg-slate-800 rounded-xl cursor-pointer">
                    {mobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
            </div>

            <aside className={`
                fixed inset-y-0 left-0 z-50 w-64 bg-[#0A1128] text-white p-6 flex flex-col justify-between shadow-2xl border-r border-slate-800 transition-transform duration-300
                md:translate-x-0 md:h-screen md:sticky md:top-0
                ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
            `}>
                <div>
                    <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-800">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-2xl bg-sky-600 flex items-center justify-center font-heading font-black text-xl shadow-md shadow-sky-600/30">
                                <Wifi className="w-5 h-5 stroke-[2.5]" />
                            </div>
                            <div>
                                <span className="text-base font-heading font-black tracking-tight block leading-none">NETMARKET</span>
                                <span className="text-[9px] uppercase font-bold text-sky-400 font-sans tracking-wider">Merchant Admin</span>
                            </div>
                        </div>
                        <button onClick={() => setMobileSidebarOpen(false)} className="md:hidden text-slate-400 cursor-pointer">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <nav className="space-y-2 font-sans">
                        <Link href="/admin/dashboard" className="flex items-center gap-3 bg-sky-600 text-white px-4 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider shadow-md shadow-sky-600/20">
                            <LayoutDashboard className="w-4 h-4" /> Dashboard
                        </Link>
                        <Link href="/admin/products" className="flex items-center gap-3 text-slate-400 hover:text-white hover:bg-slate-800/80 px-4 py-3 rounded-2xl text-xs font-semibold transition">
                            <Package className="w-4 h-4" /> Kelola Produk
                        </Link>
                    </nav>
                </div>

                <div className="pt-4 border-t border-slate-800 space-y-2 font-sans">
                    <Link href="/" className="flex items-center gap-2 text-xs text-slate-400 hover:text-white transition">
                        <ArrowLeft className="w-4 h-4" /> Beranda Toko
                    </Link>
                    <button onClick={() => router.post('/logout')} className="flex items-center gap-2 text-xs text-rose-400 hover:text-rose-300 transition w-full text-left pt-1 font-bold cursor-pointer">
                        <LogOut className="w-4 h-4" /> Keluar (Logout)
                    </button>
                </div>
            </aside>

            {mobileSidebarOpen && (
                <div className="fixed inset-0 bg-black/60 z-40 md:hidden" onClick={() => setMobileSidebarOpen(false)} />
            )}

            <main className="flex-1 p-4 sm:p-8 overflow-y-auto font-sans">
                <div className="max-w-7xl mx-auto">
                    <div className="flex items-center justify-between mb-6 sm:mb-8 pb-3 border-b-2 border-sky-600">
                        <h1 className="text-xl sm:text-2xl font-heading font-extrabold uppercase tracking-tight text-slate-900">
                            Ringkasan Transaksi & Penjualan
                        </h1>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-8">
                        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
                            <div>
                                <div className="text-xs font-bold uppercase text-slate-400 mb-1">Total Omset</div>
                                <div className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">{formatRupiah(totalRevenue)}</div>
                            </div>
                            <div className="p-3.5 rounded-2xl bg-sky-50 text-sky-600">
                                <TrendingUp className="w-6 h-6" />
                            </div>
                        </div>

                        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
                            <div>
                                <div className="text-xs font-bold uppercase text-slate-400 mb-1">Pesanan Masuk</div>
                                <div className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">{totalOrders} Order</div>
                            </div>
                            <div className="p-3.5 rounded-2xl bg-emerald-50 text-emerald-600">
                                <ShoppingBag className="w-6 h-6" />
                            </div>
                        </div>

                        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between sm:col-span-2 md:col-span-1">
                            <div>
                                <div className="text-xs font-bold uppercase text-slate-400 mb-1">Katalog Hardware</div>
                                <div className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">{totalProducts} Item</div>
                            </div>
                            <div className="p-3.5 rounded-2xl bg-indigo-50 text-indigo-600">
                                <Layers className="w-6 h-6" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-4 sm:p-8">
                        <h2 className="text-xs font-heading font-bold uppercase tracking-wider text-slate-900 mb-4 pb-2 border-b border-slate-100">
                            Pesanan Terbaru
                        </h2>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-xs">
                                <thead>
                                    <tr className="border-b border-slate-200 text-slate-400">
                                        <th className="pb-3 font-bold uppercase">No. Order</th>
                                        <th className="pb-3 font-bold uppercase">Customer</th>
                                        <th className="pb-3 font-bold uppercase hidden sm:table-cell">Bayar</th>
                                        <th className="pb-3 font-bold uppercase">Total</th>
                                        <th className="pb-3 font-bold uppercase">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {recentOrders.length === 0 ? (
                                        <tr>
                                            <td colSpan={5} className="py-8 text-center text-slate-400 font-semibold">
                                                Belum ada transaksi pesanan.
                                            </td>
                                        </tr>
                                    ) : (
                                        recentOrders.map(o => (
                                            <tr key={o.id} className="hover:bg-slate-50">
                                                <td className="py-3.5 font-bold text-sky-600">#{o.order_number}</td>
                                                <td className="py-3.5 font-heading font-bold text-slate-900">{o.customer_name}</td>
                                                <td className="py-3.5 text-slate-600 hidden sm:table-cell">{o.payment_method}</td>
                                                <td className="py-3.5 font-extrabold text-slate-900">{formatRupiah(o.total_amount)}</td>
                                                <td className="py-3.5">
                                                    <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase">
                                                        {o.order_status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}