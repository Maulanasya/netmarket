import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { CheckCircle2, Printer, Home } from 'lucide-react';
import StorefrontLayout from '@/Layouts/StorefrontLayout';

export default function OrderSuccess({ auth, order }) {
    const formatRupiah = (val) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val || 0);
    };

    return (
        <StorefrontLayout auth={auth} title="Pesanan Berhasil" showCartButton={false} showLogoutButton={false}>
            <div className="max-w-2xl mx-auto py-6 font-sans">
                <div className="bg-white rounded-[2rem] p-8 sm:p-12 border border-slate-200 shadow-sm text-center space-y-6">
                    <div className="w-20 h-20 rounded-full bg-emerald-50 text-emerald-600 border-2 border-emerald-100 flex items-center justify-center mx-auto shadow-sm">
                        <CheckCircle2 className="w-10 h-10 stroke-[2.2]" />
                    </div>

                    <div className="space-y-1">
                        <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full">
                            Pemesanan Berhasil Dibuat
                        </span>
                        <h1 className="text-2xl sm:text-3xl font-heading font-black text-slate-900 tracking-tight pt-2">
                            Terima Kasih, Pesanan Diterima!
                        </h1>
                        <p className="text-xs text-slate-500 max-w-md mx-auto">
                            Nomor Pesanan Anda: <strong className="text-slate-800 font-mono font-bold">#{order?.order_number || 'NET-20260401'}</strong>. Tim gudang kami di Bandung sedang menyiapkan packing pengiriman kargo Anda.
                        </p>
                    </div>

                    <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 text-left space-y-3 text-xs">
                        <div className="flex justify-between border-b border-slate-200/60 pb-2">
                            <span className="text-slate-500">Metode Pembayaran:</span>
                            <span className="font-bold text-slate-900">{order?.payment_method || 'Transfer Bank BCA'}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-200/60 pb-2">
                            <span className="text-slate-500">Kurir Pengiriman:</span>
                            <span className="font-bold text-slate-900">{order?.shipping_method || 'JNE Trucking'}</span>
                        </div>
                        <div className="flex justify-between pt-1">
                            <span className="font-bold text-slate-800 text-sm">Total Pembayaran:</span>
                            <span className="font-black text-sky-600 text-sm">{formatRupiah(order?.total_amount || 1055000)}</span>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                        <Link 
                            href="/" 
                            className="w-full sm:w-auto bg-sky-600 hover:bg-sky-500 text-white font-bold px-8 py-3.5 rounded-full text-xs uppercase tracking-wider shadow-lg shadow-sky-600/30 transition inline-flex items-center justify-center gap-2"
                        >
                            <Home className="w-4 h-4" /> Kembali ke Beranda
                        </Link>
                        <button 
                            onClick={() => window.print()}
                            className="w-full sm:w-auto bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-6 py-3.5 rounded-full text-xs uppercase tracking-wider transition inline-flex items-center justify-center gap-2 cursor-pointer"
                        >
                            <Printer className="w-4 h-4" /> Cetak Nota
                        </button>
                    </div>
                </div>
            </div>
        </StorefrontLayout>
    );
}