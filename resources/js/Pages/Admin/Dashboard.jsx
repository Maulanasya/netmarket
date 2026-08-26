import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { 
    LayoutDashboard, 
    Package, 
    ArrowLeft, 
    LogOut, 
    TrendingUp, 
    ShoppingBag, 
    Layers, 
    Wifi, 
    Menu, 
    X, 
    Eye, 
    MapPin, 
    Phone, 
    Mail, 
    User, 
    Truck, 
    Download, 
    CheckCircle2, 
    Lock 
} from 'lucide-react';
import Swal from 'sweetalert2';

export default function Dashboard({ totalRevenue, totalOrders, totalProducts, recentOrders = [] }) {
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [trackingNumber, setTrackingNumber] = useState('');

    // Inisialisasi data modal detail pesanan
    const handleOpenModal = (order) => {
        setSelectedOrder(order);
        setTrackingNumber(order.tracking_number || '');
    };

    // Format angka ke mata uang Rupiah
    const formatRupiah = (val) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val || 0);
    };

    // Handler pembaruan status pesanan dan nomor resi pengiriman
    const handleStatusChange = (orderId, newStatus, resi = null) => {
        const currentOrder = recentOrders.find(o => o.id === orderId) || selectedOrder;
        const finalResi = resi !== null ? resi : trackingNumber;

        if (!currentOrder.tracking_number && !finalResi && ['shipping', 'completed'].includes(newStatus)) {
            Swal.fire({
                icon: 'warning',
                title: 'Perhatian!',
                text: 'Harap isi dan simpan Nomor Resi terlebih dahulu sebelum mengubah status pesanan!',
                confirmButtonColor: '#0284c7', 
            });
            return;
        }

        router.patch(`/admin/orders/${orderId}/status`, {
            order_status: newStatus,
            tracking_number: finalResi
        }, {
            preserveScroll: true,
            onSuccess: () => {
                Swal.fire({
                    icon: 'success',
                    title: 'Berhasil!',
                    text: 'Status & Nomor Resi berhasil diperbarui!',
                    timer: 2000,
                    showConfirmButton: false,
                    position: 'top-end',
                    toast: true
                });
                setSelectedOrder(null);
            },
            onError: (errors) => {
                console.error(errors);
                Swal.fire({
                    icon: 'error',
                    title: 'Gagal!',
                    text: errors.tracking_number || 'Gagal menyimpan. Periksa kembali inputan Anda.',
                    confirmButtonColor: '#0284c7',
                });
            }
        });
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-800 flex flex-col md:flex-row selection:bg-sky-500 selection:text-white">
            <Head title="Panel Manajemen - NetMarket Admin" />

            {/* Navbar Mobile */}
            <div className="md:hidden bg-[#0A1128] text-white p-4 flex items-center justify-between shadow-md">
                <div className="flex items-center gap-2">
                    <Wifi className="w-5 h-5 text-sky-400" />
                    <span className="font-heading font-black text-sm">NETMARKET ADMIN</span>
                </div>
                <button onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)} className="p-2 bg-slate-800 rounded-xl cursor-pointer">
                    {mobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
            </div>

            {/* Sidebar Navigasi Admin */}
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

            {/* Konten Utama Dashboard */}
            <main className="flex-1 p-4 sm:p-8 overflow-y-auto font-sans">
                <div className="max-w-7xl mx-auto space-y-8">
                    
                    {/* Header Halaman & Tombol Ekspor */}
                    <div className="flex items-center justify-between pb-3 border-b-2 border-sky-600">
                        <h1 className="text-xl sm:text-2xl font-heading font-extrabold uppercase tracking-tight text-slate-900">
                            Ringkasan Transaksi & Penjualan
                        </h1>
                        <div className="flex gap-2">
                            <a 
                                href="/admin/orders/export" 
                                className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition shadow-sm"
                            >
                                <Download className="w-4 h-4" /> Export Excel
                            </a>
                        </div>
                    </div>

                    {/* Kartu Statistik Utama */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
                            <div>
                                <div className="text-xs font-bold uppercase text-slate-400 mb-1">Total Omset</div>
                                <div className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">{formatRupiah(totalRevenue)}</div>
                            </div>
                            <div className="p-3.5 rounded-2xl bg-sky-50 text-sky-600"><TrendingUp className="w-6 h-6" /></div>
                        </div>

                        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
                            <div>
                                <div className="text-xs font-bold uppercase text-slate-400 mb-1">Pesanan Masuk</div>
                                <div className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">{totalOrders} Order</div>
                            </div>
                            <div className="p-3.5 rounded-2xl bg-emerald-50 text-emerald-600"><ShoppingBag className="w-6 h-6" /></div>
                        </div>

                        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between sm:col-span-2 md:col-span-1">
                            <div>
                                <div className="text-xs font-bold uppercase text-slate-400 mb-1">Katalog Hardware</div>
                                <div className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">{totalProducts} Item</div>
                            </div>
                            <div className="p-3.5 rounded-2xl bg-indigo-50 text-indigo-600"><Layers className="w-6 h-6" /></div>
                        </div>
                    </div>

                    {/* Tabel Daftar Pesanan Terbaru */}
                    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-4 sm:p-8 space-y-4">
                        <h2 className="text-xs font-heading font-bold uppercase tracking-wider text-slate-900 pb-2 border-b border-slate-100">
                            Daftar Pesanan & Kontrol Status
                        </h2>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-xs">
                                <thead>
                                    <tr className="border-b border-slate-200 text-slate-400">
                                        <th className="pb-3 font-bold uppercase w-[15%]">No. Order</th>
                                        <th className="pb-3 font-bold uppercase w-[15%]">Customer</th>
                                        <th className="pb-3 font-bold uppercase w-[20%]">Kurir & Pembayaran</th>
                                        <th className="pb-3 font-bold uppercase w-[15%]">Total</th>
                                        <th className="pb-3 font-bold uppercase w-[35%] text-right">Status & Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {recentOrders.length === 0 ? (
                                        <tr><td colSpan={5} className="py-8 text-center text-slate-400 font-semibold">Belum ada transaksi pesanan.</td></tr>
                                    ) : (
                                        recentOrders.map(o => {
                                            const isResiEmpty = !o.tracking_number;
                                            return (
                                                <tr key={o.id} className="hover:bg-slate-50">
                                                    <td className="py-4 font-bold text-sky-600">{o.order_number}</td>
                                                    <td className="py-4 font-heading font-bold text-slate-900">{o.customer_name}</td>
                                                    <td className="py-4 text-slate-600">
                                                        <div className="font-semibold text-slate-800 truncate max-w-[200px]">{o.shipping_courier}</div>
                                                        <div className="text-[10px] text-slate-400">{o.payment_method}</div>
                                                    </td>
                                                    <td className="py-4 font-extrabold text-slate-900">{formatRupiah(o.total_amount)}</td>
                                                    <td className="py-4 text-right">
                                                        <div className="inline-flex items-center justify-end gap-2 w-full">
                                                            <select 
                                                                value={o.order_status}
                                                                disabled={isResiEmpty}
                                                                onChange={(e) => handleStatusChange(o.id, e.target.value)}
                                                                title={isResiEmpty ? "Isi nomor resi terlebih dahulu di menu Detail" : ""}
                                                                className={`rounded-xl border-slate-200 text-xs py-1.5 px-3 font-bold shadow-xs ${
                                                                    isResiEmpty 
                                                                        ? 'bg-slate-200 text-slate-400 cursor-not-allowed opacity-75' 
                                                                        : 'bg-slate-50 text-slate-700 cursor-pointer focus:border-sky-500 focus:ring-sky-500'
                                                                }`}
                                                            >
                                                                <option value="new">Baru / Pending</option>
                                                                <option value="processing">Sedang Dikemas</option>
                                                                <option value="shipping">Sedang Dikirim</option>
                                                                <option value="completed">Sudah Sampai (Selesai)</option>
                                                            </select>
                                                            
                                                            <button 
                                                                onClick={() => handleOpenModal(o)}
                                                                className="bg-slate-900 hover:bg-slate-800 text-white px-3.5 py-2 rounded-xl inline-flex items-center gap-1 font-bold text-[11px] shadow-sm cursor-pointer transition shrink-0"
                                                            >
                                                                <Eye className="w-3.5 h-3.5" /> Detail
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </main>

            {/* Modal Detail Transaksi */}
            {selectedOrder && (
                <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-[2rem] max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl space-y-6">
                        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                            <div>
                                <span className="text-[10px] font-bold text-sky-600 uppercase tracking-wider">Detail Informasi Transaksi</span>
                                <h3 className="text-lg font-heading font-black text-slate-900">Order #{selectedOrder.order_number}</h3>
                            </div>
                            <button onClick={() => setSelectedOrder(null)} className="p-2 bg-slate-100 hover:bg-slate-200 rounded-full cursor-pointer transition">
                                <X className="w-5 h-5 text-slate-600" />
                            </button>
                        </div>

                        {/* Kotak Input Nomor Resi Pengiriman */}
                        <div className="bg-sky-50 p-4 rounded-2xl border border-sky-100 space-y-2">
                            <label className="flex items-center gap-1.5 text-xs font-bold text-sky-900 uppercase tracking-wider">
                                {selectedOrder.tracking_number ? (
                                    <Lock className="w-3.5 h-3.5 text-emerald-600" />
                                ) : (
                                    <Truck className="w-3.5 h-3.5 text-sky-600" />
                                )}
                                <span>
                                    Nomor Resi Pengiriman{' '}
                                    {selectedOrder.tracking_number && (
                                        <span className="text-emerald-600 font-normal">(Terkunci / Sudah Terisi)</span>
                                    )}
                                </span>
                            </label>
                            <div className="flex gap-2">
                                <input 
                                    type="text" 
                                    value={trackingNumber}
                                    readOnly={Boolean(selectedOrder.tracking_number)}
                                    onChange={(e) => setTrackingNumber(e.target.value)}
                                    placeholder="Masukkan No. Resi Ekspedisi (Cth: JNE123456)"
                                    className={`flex-1 rounded-xl border-slate-200 text-xs px-3.5 py-2 font-medium ${
                                        selectedOrder.tracking_number 
                                            ? 'bg-slate-200 text-slate-500 cursor-not-allowed select-none' 
                                            : 'bg-white focus:border-sky-500 focus:ring-sky-500'
                                    }`}
                                />
                                {!selectedOrder.tracking_number ? (
                                    <button 
                                        type="button"
                                        onClick={() => handleStatusChange(selectedOrder.id, selectedOrder.order_status, trackingNumber)}
                                        className="bg-sky-600 hover:bg-sky-500 text-white px-4 py-2 rounded-xl text-xs font-bold uppercase transition shadow-sm cursor-pointer"
                                    >
                                        Simpan Resi
                                    </button>
                                ) : (
                                    <div className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1">
                                        <CheckCircle2 className="w-3.5 h-3.5" />
                                        <span>Sudah Disimpan</span>
                                    </div>
                                )}
                            </div>
                            {selectedOrder.tracking_number && (
                                <p className="text-[11px] text-slate-500 italic">Nomor resi pengiriman yang sah telah tersimpan dan dikunci secara permanen demi keamanan data logistik.</p>
                            )}
                        </div>

                        {/* Informasi Pembeli & Pengiriman */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
                                <div className="font-bold text-slate-400 uppercase text-[10px]">Informasi Pembeli</div>
                                <div className="flex items-center gap-2 font-bold text-slate-800"><User className="w-4 h-4 text-sky-600" /> {selectedOrder.customer_name}</div>
                                <div className="flex items-center gap-2 text-slate-600"><Phone className="w-4 h-4 text-sky-600" /> {selectedOrder.customer_phone}</div>
                                <div className="flex items-center gap-2 text-slate-600"><Mail className="w-4 h-4 text-sky-600" /> {selectedOrder.customer_email}</div>
                            </div>

                            <div className="bg-sky-50/50 p-4 rounded-2xl border border-sky-100 space-y-2">
                                <div className="font-bold text-sky-600 uppercase text-[10px]">Detail Pengiriman Kargo</div>
                                <div className="flex items-center gap-2 font-bold text-slate-800"><Truck className="w-4 h-4 text-sky-600" /> {selectedOrder.shipping_courier}</div>
                                <div className="flex items-start gap-2 text-slate-700">
                                    <MapPin className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                                    <span>{selectedOrder.shipping_address}</span>
                                </div>
                            </div>
                        </div>

                        {/* Daftar Produk */}
                        <div className="space-y-3">
                            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Daftar Produk yang Dibeli:</div>
                            <div className="space-y-2">
                                {selectedOrder.order_items && selectedOrder.order_items.map(item => (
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
                        </div>

                        {/* Rincian Pembayaran & Bukti Transfer */}
                        <div className="pt-4 border-t border-slate-100 space-y-2 text-xs">
                            <div className="flex justify-between text-slate-600">
                                <span>Metode Pembayaran:</span>
                                <span className="font-bold text-slate-900">{selectedOrder.payment_method}</span>
                            </div>
                            <div className="flex justify-between text-slate-600">
                                <span>Status Pembayaran:</span>
                                <span className="font-bold uppercase text-emerald-600">{selectedOrder.payment_status}</span>
                            </div>

                            {selectedOrder.payment_method && selectedOrder.payment_method.toLowerCase().includes('transfer') && (
                                <div className="flex justify-between items-center text-slate-600 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                                    <span className="font-bold">Bukti Transfer Customer:</span>
                                    <div>
                                        {selectedOrder.proof_of_payment ? (
                                            <a 
                                                href={`/storage/${selectedOrder.proof_of_payment}`} 
                                                target="_blank" 
                                                rel="noopener noreferrer" 
                                                className="bg-emerald-600 hover:bg-emerald-500 text-white px-3.5 py-1.5 rounded-xl font-bold uppercase text-[10px] tracking-wider transition inline-flex items-center gap-1 shadow-xs"
                                            >
                                                Lihat Bukti Transfer
                                            </a>
                                        ) : (
                                            <span className="text-amber-600 font-bold text-[11px] bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                                                Belum Unggah Bukti
                                            </span>
                                        )}
                                    </div>
                                </div>
                            )}

                            <div className="flex justify-between text-sm font-black text-slate-900 pt-2 border-t border-dashed border-slate-200">
                                <span>Total Keseluruhan (Termasuk Ongkir):</span>
                                <span className="text-sky-600">{formatRupiah(selectedOrder.total_amount)}</span>
                            </div>
                        </div>

                        <div className="pt-2 flex justify-end">
                            <button 
                                onClick={() => setSelectedOrder(null)}
                                className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer transition"
                            >
                                Tutup Detail
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}