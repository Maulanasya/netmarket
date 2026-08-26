import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { 
    ShoppingBag, 
    Trash2, 
    Plus, 
    Minus, 
    ArrowRight, 
    ArrowLeft, 
    ShoppingCart, 
    CheckCircle2 
} from 'lucide-react';
import { useCart } from '@/Contexts/CartContext';
import StorefrontLayout from '@/Layouts/StorefrontLayout';

export default function Cart({ auth }) {
    const { cart, removeFromCart, updateQuantity, totalCount, subtotal } = useCart();

    // Format angka ke mata uang Rupiah
    const formatRupiah = (val) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val || 0);
    };

    return (
        <StorefrontLayout auth={auth} title="Troli Belanja" showCartButton={false} showLogoutButton={false}>
            <div className="max-w-5xl mx-auto w-full">
                
                {/* Navigasi Kembali ke Katalog */}
                <div className="mb-6">
                    <Link 
                        href="/" 
                        className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 font-heading font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-full border border-slate-200 shadow-xs transition duration-300 group"
                    >
                        <ArrowLeft className="w-4 h-4 text-sky-600 transition-transform group-hover:-translate-x-1" /> 
                        <span>Kembali ke Katalog</span>
                    </Link>
                </div>

                {/* Judul Halaman */}
                <h1 className="text-xl sm:text-2xl font-heading font-black text-slate-900 uppercase tracking-tight mb-6 flex items-center gap-2.5">
                    <ShoppingCart className="w-6 h-6 text-sky-600" />
                    <span>Troli Pesanan Saya ({totalCount} Item)</span>
                </h1>

                {/* Kondisi Jika Troli Kosong */}
                {cart.length === 0 ? (
                    <div className="bg-white rounded-[2rem] p-12 text-center border border-slate-200 shadow-sm space-y-4">
                        <div className="w-16 h-16 rounded-full bg-sky-50 text-sky-600 flex items-center justify-center mx-auto">
                            <ShoppingBag className="w-8 h-8" />
                        </div>
                        <h2 className="text-base font-bold text-slate-900">Troli Belanja Masih Kosong</h2>
                        <p className="text-xs text-slate-500 max-w-sm mx-auto">Belum ada perangkat jaringan atau modul optik yang ditambahkan ke troli Anda.</p>
                        <Link href="/" className="inline-block bg-sky-600 hover:bg-sky-500 text-white font-bold px-6 py-2.5 rounded-full text-xs uppercase tracking-wider transition shadow-md shadow-sky-600/30">
                            Mulai Belanja
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        
                        {/* Daftar Produk di Troli */}
                        <div className="lg:col-span-8 space-y-4">
                            {cart.map(item => (
                                <div key={item.id} className="bg-white rounded-[2rem] p-4 sm:p-5 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
                                    <div className="flex items-center gap-4 w-full sm:flex-1 min-w-0">
                                        <img src={item.image_url} alt={item.title} className="w-16 h-16 rounded-2xl object-cover border border-slate-100 shrink-0" />
                                        <div className="min-w-0 flex-1">
                                            <h3 className="text-xs font-heading font-bold text-slate-900 line-clamp-2 leading-snug mb-1">{item.title}</h3>
                                            <div className="text-xs font-extrabold text-sky-600">{formatRupiah(item.price)}</div>
                                        </div>
                                    </div>

                                    {/* Kontrol Kuantitas & Hapus Item */}
                                    <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100 shrink-0">
                                        <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-full border border-slate-200">
                                            <button 
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)} 
                                                className="p-1 rounded-full bg-white shadow-xs hover:bg-slate-100 text-slate-700 cursor-pointer"
                                                aria-label="Kurangi jumlah"
                                            >
                                                <Minus className="w-3.5 h-3.5" />
                                            </button>
                                            <span className="text-xs font-bold px-3">{item.quantity}</span>
                                            <button 
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)} 
                                                className="p-1 rounded-full bg-white shadow-xs hover:bg-slate-100 text-slate-700 cursor-pointer"
                                                aria-label="Tambah jumlah"
                                            >
                                                <Plus className="w-3.5 h-3.5" />
                                            </button>
                                        </div>

                                        <div className="flex items-center">
                                            <button 
                                                onClick={() => removeFromCart(item.id)} 
                                                className="p-2 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-xl transition cursor-pointer flex items-center justify-center" 
                                                title="Hapus Item"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Ringkasan Belanja & Checkout */}
                        <div className="lg:col-span-4">
                            <div className="bg-white rounded-[2rem] p-6 border border-slate-200 shadow-sm space-y-4 sticky top-28">
                                <h2 className="text-sm font-heading font-bold uppercase text-slate-900 pb-3 border-b border-slate-100 flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-sky-600" />
                                    <span>Ringkasan Belanja</span>
                                </h2>
                                <div className="space-y-2 text-xs">
                                    <div className="flex justify-between text-slate-600">
                                        <span>Total Item:</span>
                                        <span className="font-semibold text-slate-900">{totalCount} Perangkat</span>
                                    </div>
                                    <div className="flex justify-between text-slate-600">
                                        <span>Subtotal:</span>
                                        <span className="font-extrabold text-slate-900 text-sm">{formatRupiah(subtotal)}</span>
                                    </div>
                                </div>

                                <div className="pt-3 border-t border-slate-100">
                                    <Link href="/checkout" className="w-full bg-sky-600 hover:bg-sky-500 text-white font-bold py-3 rounded-full flex items-center justify-center gap-2 text-xs uppercase tracking-wider shadow-lg shadow-sky-600/30 transition">
                                        <span>Lanjut ke Pengiriman</span> 
                                        <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </StorefrontLayout>
    );
}