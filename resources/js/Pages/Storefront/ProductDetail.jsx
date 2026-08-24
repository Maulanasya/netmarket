import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { ShoppingBag, Star, ShieldCheck, Truck, RotateCcw, ArrowLeft, Plus, Minus, CheckCircle2, ArrowRight } from 'lucide-react';
import { useCart } from '@/Contexts/CartContext';
import StorefrontLayout from '@/Layouts/StorefrontLayout';

export default function ProductDetail({ auth, product }) {
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);
    const [showToast, setShowToast] = useState(false);

    const formatRupiah = (val) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val || 0);
    };

    const handleAddToCart = () => {
        if (!auth?.user) {
            router.visit('/login');
            return;
        }
        addToCart(product, quantity);
        setShowToast(true);
        setTimeout(() => setShowToast(false), 4000);
    };

    return (
        <StorefrontLayout auth={auth} title={product.title} showLogoutButton={false}>
            <div className="max-w-5xl mx-auto space-y-8 font-sans">
                {showToast && (
                    <div className="fixed bottom-8 right-8 z-[9999] animate-bounce-subtle">
                        <div className="bg-[#0A1128] text-white px-5 py-4 rounded-[2rem] shadow-2xl border-2 border-sky-500/40 flex items-center gap-4 max-w-sm backdrop-blur-md">
                            <img src={product.image_url} alt="" className="w-12 h-12 rounded-2xl object-cover border border-white/20 shrink-0" />
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-1.5 text-sky-400 text-xs font-bold uppercase tracking-wider">
                                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> BERHASIL MASUK TROLI!
                                </div>
                                <div className="text-xs font-heading font-bold truncate text-white mt-0.5">{product.title}</div>
                                <div className="text-[11px] text-slate-300">{quantity} item • {formatRupiah(product.price * quantity)}</div>
                            </div>
                            <Link href="/checkout" className="bg-[#0284C7] hover:bg-[#02689d] text-white text-xs font-extrabold px-4 py-2 rounded-full uppercase tracking-wider flex items-center gap-1">
                                BAYAR <ArrowRight className="w-3 h-3" />
                            </Link>
                        </div>
                    </div>
                )}

                <div className="mb-6">
                    <Link 
                        href="/" 
                        className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 font-heading font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-full border border-slate-200 shadow-xs transition duration-300 group"
                    >
                        <ArrowLeft className="w-4 h-4 text-sky-600 transition-transform group-hover:-translate-x-1" /> 
                        <span>Kembali ke Katalog</span>
                    </Link>
                </div>

                <div className="bg-white rounded-[2rem] p-6 sm:p-10 border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                    <div className="md:col-span-5 relative aspect-square rounded-3xl overflow-hidden bg-slate-50 border border-slate-100">
                        <img src={product.image_url} alt={product.title} className="w-full h-full object-cover" />
                        {product.discount_percent > 0 && (
                            <span className="absolute top-3 left-3 bg-rose-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase shadow-sm">
                                HEMAT {product.discount_percent}%
                            </span>
                        )}
                    </div>

                    <div className="md:col-span-7 space-y-5">
                        <div>
                            <div className="text-xs font-bold text-sky-600 uppercase tracking-wider mb-1.5">{product.category?.name} • QC PASSED DISTRIBUTOR RESMI</div>
                            <h1 className="text-xl sm:text-2xl font-heading font-black text-slate-900 leading-snug">{product.title}</h1>
                            <div className="flex items-center gap-2 mt-2 text-xs">
                                <div className="flex items-center text-amber-500 font-bold gap-1"><Star className="w-4 h-4 fill-current" /> {product.rating || '4.9'}</div>
                                <span className="text-slate-300">|</span>
                                <span className="text-emerald-600 font-bold bg-emerald-50 px-2.5 py-0.5 rounded-full">Stok Ready ({product.stock || 45} Unit)</span>
                            </div>
                        </div>

                        <div className="bg-sky-50/60 p-4 rounded-2xl border border-sky-100">
                            <div className="text-2xl sm:text-3xl font-heading font-black text-slate-900 tracking-tight">
                                {formatRupiah(product.price)}
                            </div>
                            {product.original_price && (
                                <div className="text-xs text-slate-400 line-through mt-0.5 font-medium">{formatRupiah(product.original_price)}</div>
                            )}
                        </div>

                        <p className="text-xs text-slate-600 leading-relaxed font-normal">
                            {product.description || 'Perangkat jaringan berstandar industrial dengan redaman laser stabil untuk performa ISP dan server operasional 24/7.'}
                        </p>

                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                            <div className="flex items-center justify-center gap-3 bg-slate-50 p-2 rounded-full border border-slate-200">
                                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 rounded-full bg-white shadow-xs text-slate-700 hover:bg-slate-100 cursor-pointer"><Minus className="w-4 h-4" /></button>
                                <span className="text-xs font-bold px-4">{quantity}</span>
                                <button onClick={() => setQuantity(quantity + 1)} className="p-2 rounded-full bg-white shadow-xs text-slate-700 hover:bg-slate-100 cursor-pointer"><Plus className="w-4 h-4" /></button>
                            </div>

                            <button 
                                onClick={handleAddToCart}
                                className="flex-1 bg-sky-600 hover:bg-sky-500 text-white font-bold py-3.5 px-6 rounded-full text-xs uppercase tracking-wider shadow-lg shadow-sky-600/30 flex items-center justify-center gap-2 transition cursor-pointer"
                            >
                                <ShoppingBag className="w-4 h-4" /> Masukkan ke Troli
                            </button>
                        </div>

                        <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-100 text-[11px] text-slate-600 font-semibold">
                            <div className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-sky-600 shrink-0" /> 100% Original</div>
                            <div className="flex items-center gap-1.5"><Truck className="w-4 h-4 text-sky-600 shrink-0" /> Packing Kargo</div>
                            <div className="flex items-center gap-1.5"><RotateCcw className="w-4 h-4 text-sky-600 shrink-0" /> Garansi 7 Hari</div>
                        </div>
                    </div>
                </div>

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
            </div>
        </StorefrontLayout>
    );
}