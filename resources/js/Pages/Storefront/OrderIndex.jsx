import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { 
    Package, 
    Truck, 
    Clock, 
    CheckCircle2, 
    MapPin, 
    ChevronRight, 
    CreditCard, 
    ArrowLeft, 
    CheckCircle, 
    Star, 
    MessageSquare, 
    Lock 
} from 'lucide-react';
import StorefrontLayout from '@/Layouts/StorefrontLayout';
import Swal from 'sweetalert2';

export default function OrdersIndex({ auth, orders = [] }) {
    // Format angka ke mata uang Rupiah
    const formatRupiah = (val) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val || 0);
    };

    // Komponen lencana status pesanan yang dinamis
    const getStatusBadge = (status) => {
        switch (status) {
            case 'pending':
            case 'new':
                return (
                    <span className="bg-amber-50 text-amber-700 border border-amber-200 px-3 py-1 rounded-full text-[11px] font-bold inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> Menunggu Konfirmasi
                    </span>
                );
            case 'waiting_verification':
                return (
                    <span className="bg-indigo-50 text-indigo-700 border border-indigo-200 px-3 py-1 rounded-full text-[11px] font-bold inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> Verifikasi Pembayaran
                    </span>
                );
            case 'processing':
                return (
                    <span className="bg-sky-50 text-sky-700 border border-sky-200 px-3 py-1 rounded-full text-[11px] font-bold inline-flex items-center gap-1">
                        <Package className="w-3.5 h-3.5" /> Sedang Dikemas
                    </span>
                );
            case 'shipping':
                return (
                    <span className="bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full text-[11px] font-bold inline-flex items-center gap-1">
                        <Truck className="w-3.5 h-3.5" /> Sedang Dikirim
                    </span>
                );
            case 'completed':
                return (
                    <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 rounded-full text-[11px] font-bold inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Sudah Sampai
                    </span>
                );
            default:
                return (
                    <span className="bg-slate-50 text-slate-700 px-3 py-1 rounded-full text-[11px] font-bold">
                        {status}
                    </span>
                );
        }
    };

    return (
        <StorefrontLayout auth={auth} title="Pesanan Saya" showCartButton={false} showLogoutButton={false}>
            <div className="max-w-4xl mx-auto space-y-6 font-sans">
                
                {/* Navigasi Kembali */}
                <div>
                    <Link 
                        href="/" 
                        className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 font-heading font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-full border border-slate-200 shadow-xs transition duration-300 group"
                    >
                        <ArrowLeft className="w-4 h-4 text-sky-600 transition-transform group-hover:-translate-x-1" /> 
                        <span>Kembali ke Beranda</span>
                    </Link>
                </div>

                {/* Judul Halaman */}
                <div>
                    <h1 className="text-xl sm:text-2xl font-heading font-black text-slate-900 uppercase tracking-tight">
                        Status Pesanan Saya
                    </h1>
                    <p className="text-xs text-slate-500 mt-0.5">Pantau progres pengemasan, rincian produk, dan nomor resi pengiriman Anda.</p>
                </div>

                {/* Kondisi Jika Riwayat Pesanan Kosong */}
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
                                    {/* Informasi Header Pesanan */}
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

                                    {/* Informasi Kurir & Nomor Resi */}
                                    {order.tracking_number ? (
                                        <div className="bg-sky-50 p-4 rounded-2xl border border-sky-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs">
                                            <div className="space-y-1">
                                                <span className="text-sky-700 block text-[10px] uppercase font-extrabold tracking-wider">Kurir & Nomor Resi Pengiriman</span>
                                                <div className="font-extrabold text-slate-900 text-sm flex items-center gap-1.5">
                                                    <Truck className="w-4 h-4 text-sky-600 shrink-0" />
                                                    <span>{order.shipping_courier}</span>
                                                    <span className="text-slate-300">—</span>
                                                    <span className="text-sky-600 font-mono select-all bg-white px-2.5 py-0.5 rounded-lg border border-sky-200 shadow-2xs">
                                                        {order.tracking_number}
                                                    </span>
                                                </div>
                                            </div>
                                            <span className="bg-sky-600 text-white px-3 py-1.5 rounded-xl font-bold text-[10px] uppercase tracking-wider self-end sm:self-center">
                                                Dalam Pengiriman
                                            </span>
                                        </div>
                                    ) : (
                                        <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 text-xs text-slate-500 flex items-center gap-2">
                                            <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                                            <span>Nomor resi pengiriman akan muncul di sini setelah admin memproses pesanan Anda.</span>
                                        </div>
                                    )}

                                    {/* Form Unggah Bukti Transfer Bank */}
                                    {order.payment_method.toLowerCase().includes('transfer') && !order.proof_of_payment && (
                                        <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 space-y-2 text-xs">
                                            <span className="font-bold text-amber-900 block uppercase tracking-wider text-[11px]">Selesaikan Pembayaran Transfer Bank</span>
                                            <p className="text-slate-600">Silakan lakukan transfer ke Rekening BCA <strong>1234567890</strong> (a.n NetMarket Tech), lalu unggah foto bukti transfer di bawah ini:</p>
                                            <form onSubmit={(e) => {
                                                e.preventDefault();
                                                const formData = new FormData();
                                                formData.append('proof_of_payment', e.target.proof.files[0]);
                                                
                                                router.post(`/my-orders/${order.id}/upload-proof`, formData, {
                                                    preserveScroll: true,
                                                    onSuccess: () => {
                                                        Swal.fire({
                                                            icon: 'success',
                                                            title: 'Berhasil Diunggah!',
                                                            text: 'Bukti transfer berhasil diunggah! Menunggu verifikasi admin.',
                                                            timer: 2500,
                                                            showConfirmButton: false,
                                                            position: 'top-end',
                                                            toast: true,
                                                            background: '#0A1128',
                                                            color: '#ffffff',
                                                            iconColor: '#38bdf8'
                                                        });
                                                    },
                                                    onError: () => {
                                                        Swal.fire({
                                                            icon: 'error',
                                                            title: 'Gagal',
                                                            text: 'Pastikan file berformat gambar (JPG/PNG) dan ukuran tidak melebihi 2MB.',
                                                            confirmButtonColor: '#0284c7',
                                                        });
                                                    }
                                                });
                                            }} className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center pt-1">
                                                <input 
                                                    type="file" 
                                                    name="proof" 
                                                    accept="image/*" 
                                                    required 
                                                    className="text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-amber-200 file:text-amber-900 hover:file:bg-amber-300 cursor-pointer bg-white rounded-xl border border-amber-200 p-1" 
                                                />
                                                <button type="submit" className="bg-amber-600 hover:bg-amber-500 text-white px-5 py-2.5 rounded-xl font-bold uppercase tracking-wider transition shadow-sm cursor-pointer">
                                                    Upload Bukti
                                                </button>
                                            </form>
                                        </div>
                                    )}

                                    {/* Status Bukti Transfer Terunggah */}
                                    {order.proof_of_payment && (
                                        <div className="bg-emerald-50 p-3.5 rounded-2xl border border-emerald-200 text-xs text-emerald-800 flex items-center justify-between">
                                            <div className="flex items-center gap-2 font-medium">
                                                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                                                <span>Bukti transfer telah diunggah dan sedang menunggu verifikasi Admin.</span>
                                            </div>
                                            <a href={`/storage/${order.proof_of_payment}`} target="_blank" rel="noopener noreferrer" className="bg-emerald-600 hover:bg-emerald-500 text-white px-3.5 py-1.5 rounded-xl font-bold uppercase tracking-wider transition">
                                                Lihat Foto
                                            </a>
                                        </div>
                                    )}

                                    {/* Form Ulasan Produk (Aktif Jika Status Completed) */}
                                    {currentStatus === 'completed' && (() => {
                                        const existingReview = order.reviews && order.reviews.length > 0 ? order.reviews[0] : null;

                                        return (
                                            <div className={`p-4 rounded-2xl border space-y-3 ${existingReview ? 'bg-slate-50 border-slate-200' : 'bg-amber-50/65 border-amber-200'}`}>
                                                <div className="flex items-center justify-between">
                                                    <span className={`font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 ${existingReview ? 'text-slate-700' : 'text-amber-900'}`}>
                                                        {existingReview ? <Lock className="w-3.5 h-3.5 text-slate-500" /> : <Star className="w-3.5 h-3.5 text-amber-600" />}
                                                        <span>{existingReview ? 'Ulasan Telah Dikirim' : 'Beri Ulasan Produk'}</span>
                                                    </span>
                                                    <span className="text-[11px] text-slate-500">
                                                        {existingReview ? 'Terima kasih atas ulasan Anda!' : 'Bantu pembeli lain dengan pengalaman belanjamu!'}
                                                    </span>
                                                </div>
                                                
                                                <form onSubmit={(e) => {
                                                    if (existingReview) return;
                                                    e.preventDefault();
                                                    const formData = {
                                                        rating: e.target.rating.value,
                                                        comment: e.target.comment.value,
                                                        product_id: e.target.product_id.value,
                                                        order_id: order.id
                                                    };
                                                    
                                                    router.post(`/my-orders/${order.id}/review`, formData, {
                                                        preserveScroll: true,
                                                        onSuccess: () => {
                                                            Swal.fire({
                                                                icon: 'success',
                                                                title: 'Terima Kasih!',
                                                                text: 'Ulasan Anda berhasil dikirim.',
                                                                timer: 2000,
                                                                showConfirmButton: false,
                                                                position: 'top-end',
                                                                toast: true,
                                                                background: '#0A1128',
                                                                color: '#ffffff',
                                                                iconColor: '#38bdf8'
                                                            });
                                                        }
                                                    });
                                                }} className="space-y-3">
                                                    {order.order_items.map(item => (
                                                        <input type="hidden" key={item.id} name="product_id" value={item.product_id} />
                                                    ))}
                                                    
                                                    <div className="flex items-center gap-3">
                                                        <label className="text-xs font-bold text-slate-700">Rating:</label>
                                                        <select 
                                                            name="rating" 
                                                            disabled={Boolean(existingReview)}
                                                            defaultValue={existingReview ? existingReview.rating : "5"}
                                                            className="rounded-xl border-slate-200 text-xs py-1 px-3 font-bold bg-white disabled:bg-slate-100 disabled:text-slate-500 cursor-pointer"
                                                        >
                                                            <option value="5">5/5 - Sangat Baik</option>
                                                            <option value="4">4/5 - Baik</option>
                                                            <option value="3">3/5 - Cukup</option>
                                                            <option value="2">2/5 - Kurang</option>
                                                            <option value="1">1/5 - Buruk</option>
                                                        </select>
                                                    </div>

                                                    <textarea 
                                                        name="comment" 
                                                        rows="2" 
                                                        disabled={Boolean(existingReview)}
                                                        defaultValue={existingReview ? existingReview.comment : ""}
                                                        placeholder="Tulis ulasan produk di sini (cth: Barang original, pengiriman cepat!)..." 
                                                        required
                                                        className="w-full rounded-xl border-slate-200 text-xs p-3 bg-white disabled:bg-slate-100 disabled:text-slate-600 focus:border-sky-500 focus:ring-sky-500"
                                                    ></textarea>

                                                    {!existingReview ? (
                                                        <button type="submit" className="bg-amber-600 hover:bg-amber-500 text-white px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition shadow-sm cursor-pointer">
                                                            Kirim Ulasan
                                                        </button>
                                                    ) : (
                                                        <div className="text-[11px] font-bold text-emerald-600 flex items-center gap-1">
                                                            <CheckCircle2 className="w-3.5 h-3.5" />
                                                            <span>Ulasan terkunci dan telah dipublikasikan ke halaman produk.</span>
                                                        </div>
                                                    )}
                                                </form>
                                            </div>
                                        );
                                    })()}

                                    {/* Rincian Item Barang */}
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

                                    {/* Informasi Kurir & Metode Pembayaran */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs text-slate-600">
                                        <div className="flex items-center gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
                                            <Truck className="w-4 h-4 text-sky-600 shrink-0" />
                                            <span className="truncate">Kurir Pilihan: <strong className="text-slate-800">{order.shipping_courier}</strong></span>
                                        </div>
                                        <div className="flex items-center gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
                                            <CreditCard className="w-4 h-4 text-slate-500 shrink-0" />
                                            <span className="truncate">Metode Bayar: <strong className="text-slate-800">{order.payment_method}</strong></span>
                                        </div>
                                    </div>

                                    {/* Total Tagihan & Aksi Tombol Lacak */}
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
                                                    <MapPin className="w-4 h-4" /> <span>Lacak GPS Real-Time</span> <ChevronRight className="w-3.5 h-3.5" />
                                                </Link>
                                            ) : (
                                                <div className="text-xs font-bold text-slate-400 bg-slate-100 px-4 py-2 rounded-full uppercase">
                                                    Status: {currentStatus}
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