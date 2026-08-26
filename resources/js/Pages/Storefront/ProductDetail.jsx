import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import { 
    ShoppingBag, 
    Star, 
    ShieldCheck, 
    Truck, 
    RotateCcw, 
    ArrowLeft, 
    Plus, 
    Minus, 
    Layers, 
    MessageSquare, 
    CheckCircle2 
} from 'lucide-react';
import { useCart } from '@/Contexts/CartContext';
import StorefrontLayout from '@/Layouts/StorefrontLayout';
import Swal from 'sweetalert2';

export default function ProductDetail({ auth, product }) {
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);
    
    // Inisialisasi varian aktif pertama secara default jika produk memiliki varian
    const [selectedVariant, setSelectedVariant] = useState(
        product.variants && product.variants.length > 0 ? product.variants[0] : null
    );

    // Penentuan harga dan stok dinamis berdasarkan varian atau produk utama
    const activePrice = selectedVariant ? selectedVariant.price : (product.price || 0);
    const activeStock = selectedVariant ? selectedVariant.stock : (product.stock || 0);

    // Format angka ke mata uang Rupiah
    const formatRupiah = (val) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val || 0);
    };

    // Handler penambahan produk ke keranjang belanja
    const handleAddToCart = () => {
        const productToCart = {
            ...product,
            price: activePrice,
            title: selectedVariant ? `${product.title} (${selectedVariant.variant_name})` : product.title
        };
        
        addToCart(productToCart, quantity);

        // Notifikasi Toast interaktif menggunakan SweetAlert2
        Swal.fire({
            icon: 'success',
            title: 'Berhasil ditambahkan ke troli!',
            text: `${quantity}x ${productToCart.title}`,
            showConfirmButton: false,
            timer: 1800,
            position: 'top-end',
            toast: true,
            background: '#0A1128',
            color: '#ffffff',
            iconColor: '#38bdf8'
        });
    };

    return (
        <StorefrontLayout auth={auth} title={product.title} showLogoutButton={false}>
            <div className="max-w-5xl mx-auto space-y-8 font-sans relative">
                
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

                {/* Informasi Utama Produk */}
                <div className="bg-white rounded-[2rem] p-6 sm:p-10 border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                    
                    {/* Gambar Produk */}
                    <div className="md:col-span-5 relative aspect-square rounded-3xl overflow-hidden bg-slate-50 border border-slate-100">
                        <img src={product.image_url} alt={product.title} className="w-full h-full object-cover" />
                        {product.discount_percent > 0 && (
                            <span className="absolute top-3 left-3 bg-rose-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase shadow-sm">
                                Hemat {product.discount_percent}%
                            </span>
                        )}
                    </div>

                    {/* Detail & Aksi Pembelian */}
                    <div className="md:col-span-7 space-y-5">
                        <div>
                            <div className="text-xs font-bold text-sky-600 uppercase tracking-wider mb-1.5">
                                {product.category?.name} • QC Passed Distributor Resmi
                            </div>
                            <h1 className="text-xl sm:text-2xl font-heading font-black text-slate-900 leading-snug">
                                {product.title}
                            </h1>
                            <div className="flex items-center gap-2 mt-2 text-xs">
                                <div className="flex items-center text-amber-500 font-bold gap-1">
                                    <Star className="w-4 h-4 fill-current" /> 
                                    <span>{product.rating || '4.9'}</span>
                                </div>
                                <span className="text-slate-300">|</span>
                                <span className="text-emerald-600 font-bold bg-emerald-50 px-2.5 py-0.5 rounded-full">
                                    Stok Ready ({activeStock} Unit)
                                </span>
                            </div>
                        </div>

                        {/* Kotak Harga */}
                        <div className="bg-sky-50/60 p-4 rounded-2xl border border-sky-100">
                            <div className="text-2xl sm:text-3xl font-heading font-black text-slate-900 tracking-tight">
                                {formatRupiah(activePrice)}
                            </div>
                            {product.original_price && !selectedVariant && (
                                <div className="text-xs text-slate-400 line-through mt-0.5 font-medium">
                                    {formatRupiah(product.original_price)}
                                </div>
                            )}
                        </div>

                        {/* Pilihan Varian Produk */}
                        {product.variants && product.variants.length > 0 && (
                            <div className="space-y-2">
                                <label className="font-bold text-slate-700 uppercase tracking-wider text-xs flex items-center gap-1.5">
                                    <Layers className="w-3.5 h-3.5 text-sky-600" />
                                    <span>Pilih Varian / Ukuran:</span>
                                </label>
                                <div className="flex flex-wrap gap-2">
                                    {product.variants.map((variant) => (
                                        <button
                                            key={variant.id}
                                            type="button"
                                            onClick={() => setSelectedVariant(variant)}
                                            className={`px-4 py-2 rounded-2xl border text-xs font-bold transition cursor-pointer ${
                                                selectedVariant?.id === variant.id 
                                                    ? 'border-sky-500 bg-sky-50 text-sky-700 shadow-xs' 
                                                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                                            }`}
                                        >
                                            {variant.variant_name} - {formatRupiah(variant.price)}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        <p className="text-xs text-slate-600 leading-relaxed font-normal">
                            {product.description || 'Perangkat jaringan berstandar industrial dengan redaman laser stabil untuk performa ISP dan server operasional 24/7.'}
                        </p>

                        {/* Pengatur Kuantitas & Tombol Keranjang */}
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                            <div className="flex items-center justify-center gap-3 bg-slate-50 p-2 rounded-full border border-slate-200">
                                <button 
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))} 
                                    className="p-2 rounded-full bg-white shadow-xs text-slate-700 hover:bg-slate-100 cursor-pointer"
                                    aria-label="Kurangi jumlah"
                                >
                                    <Minus className="w-4 h-4" />
                                </button>
                                <span className="text-xs font-bold px-4">{quantity}</span>
                                <button 
                                    onClick={() => setQuantity(Math.min(activeStock, quantity + 1))} 
                                    className="p-2 rounded-full bg-white shadow-xs text-slate-700 hover:bg-slate-100 cursor-pointer"
                                    aria-label="Tambah jumlah"
                                >
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>

                            <button 
                                onClick={handleAddToCart}
                                disabled={activeStock <= 0}
                                className="flex-1 bg-sky-600 hover:bg-sky-500 text-white font-bold py-3.5 px-6 rounded-full text-xs uppercase tracking-wider shadow-lg shadow-sky-600/30 flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-50"
                            >
                                <ShoppingBag className="w-4 h-4" /> 
                                <span>{activeStock > 0 ? 'Masukkan ke Troli' : 'Stok Habis'}</span>
                            </button>
                        </div>

                        {/* Fitur Unggulan Toko */}
                        <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-100 text-[11px] text-slate-600 font-semibold">
                            <div className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-sky-600 shrink-0" /> 100% Original</div>
                            <div className="flex items-center gap-1.5"><Truck className="w-4 h-4 text-sky-600 shrink-0" /> Packing Kargo</div>
                            <div className="flex items-center gap-1.5"><RotateCcw className="w-4 h-4 text-sky-600 shrink-0" /> Garansi 7 Hari</div>
                        </div>
                    </div>
                </div>

                {/* Spesifikasi Teknis Produk */}
                {product.specs && (
                    <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
                        <h2 className="text-sm font-heading font-bold uppercase tracking-wider text-slate-900 pb-3 border-b border-slate-100">
                            Spesifikasi Teknis & Kompatibilitas Port
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                            {Object.entries(product.specs).map(([k, v]) => (
                                <div key={k} className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 flex justify-between">
                                    <span className="text-slate-500 font-medium uppercase text-[11px]">{k}</span>
                                    <span className="font-bold text-slate-800">{v}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Bagian Ulasan & Penilaian Pembeli */}
                {product.reviews && product.reviews.length > 0 && (
                    <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
                        <h2 className="text-sm font-heading font-bold uppercase tracking-wider text-slate-900 pb-3 border-b border-slate-100 flex items-center justify-between">
                            <span className="flex items-center gap-2">
                                <MessageSquare className="w-4 h-4 text-sky-600" />
                                <span>Ulasan Pembeli ({product.reviews_count})</span>
                            </span>
                            <span className="text-amber-500 flex items-center gap-1 font-bold">
                                <Star className="w-4 h-4 fill-current" /> 
                                <span>{product.rating} / 5.0</span>
                            </span>
                        </h2>
                        <div className="space-y-3">
                            {product.reviews.map(review => (
                                <div key={review.id} className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1">
                                    <div className="flex items-center justify-between text-xs">
                                        <div className="flex items-center gap-1.5 font-bold text-slate-800">
                                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                                            <span>{review.user?.name || 'Customer NetMarket'}</span>
                                        </div>
                                        <div className="flex items-center text-amber-500 gap-0.5">
                                            {[...Array(review.rating)].map((_, i) => (
                                                <Star key={i} className="w-3 h-3 fill-current" />
                                            ))}
                                        </div>
                                    </div>
                                    <p className="text-xs text-slate-600 font-normal pl-5">{review.comment}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </StorefrontLayout>
    );
}