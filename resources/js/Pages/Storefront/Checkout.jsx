import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { 
    MapPin, 
    Truck, 
    ArrowLeft, 
    ArrowRight, 
    CheckCircle, 
    QrCode, 
    Banknote, 
    ShieldCheck, 
    CreditCard, 
    Package 
} from 'lucide-react';
import { useCart } from '@/Contexts/CartContext';
import StorefrontLayout from '@/Layouts/StorefrontLayout';

export default function Checkout({ auth, savedAddresses = [] }) {
    const { cart, subtotal, clearCart } = useCart();
    
    // Inisialisasi alamat default dari buku alamat pengguna
    const defaultAddr = savedAddresses.find(a => a.is_default) || savedAddresses[0] || {};

    // Form handling menggunakan Inertia useForm
    const { data, setData, post, processing, errors } = useForm({
        customer_name: defaultAddr.recipient_name || auth?.user?.name || '',
        customer_phone: defaultAddr.phone || auth?.user?.whatsapp || '',
        customer_email: auth?.user?.email || '',
        shipping_address: defaultAddr.full_address || '',
        shipping_courier: 'JNE Trucking / Kargo (Dropcore & Router)',
        payment_method: 'Transfer Bank BCA',
        cart: cart,
        subtotal: subtotal,
        shipping_cost: 35000,
        total_amount: subtotal + 35000,
    });

    // Format angka ke mata uang Rupiah
    const formatRupiah = (val) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val || 0);
    };

    // Handler pemilihan alamat dari daftar buku alamat tersimpan
    const handleSelectAddress = (addr) => {
        setData(prev => ({
            ...prev,
            customer_name: addr.recipient_name,
            customer_phone: addr.phone,
            shipping_address: `${addr.full_address}${addr.city ? `, Kota/Kab: ${addr.city}` : ''}${addr.postal_code ? ` (Kode Pos: ${addr.postal_code})` : ''}`
        }));
    };

    // Handler pengiriman data checkout ke server
    const submitCheckout = (e) => {
        e.preventDefault();
        
        post('/checkout', {
            data: {
                ...data,
                cart: cart,
                subtotal: subtotal,
                total_amount: subtotal + 35000,
            },
            onSuccess: () => {
                if (typeof clearCart === 'function') {
                    clearCart();
                }
            }
        });
    };

    const totalTagihan = subtotal + 35000;

    return (
        <StorefrontLayout auth={auth} title="Checkout Pengiriman" showCartButton={false} showLogoutButton={false}>
            <div className="max-w-5xl mx-auto space-y-8 font-sans">
                
                {/* Navigasi & Judul Halaman */}
                <div>
                    <div className="mb-6">
                        <Link 
                            href="/cart" 
                            className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 font-heading font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-full border border-slate-200 shadow-xs transition duration-300 group"
                        >
                            <ArrowLeft className="w-4 h-4 text-sky-600 transition-transform group-hover:-translate-x-1" /> 
                            <span>Kembali ke Troli</span>
                        </Link>
                    </div>
                    <h1 className="text-xl sm:text-2xl font-heading font-black text-slate-900 uppercase tracking-tight mt-2">
                        Pengiriman & Pembayaran Hardware
                    </h1>
                    <p className="text-xs text-slate-500">Lengkapi alamat instalasi dan pilih kurir bergaransi resmi.</p>
                </div>

                {/* Form Utama Checkout */}
                <form onSubmit={submitCheckout} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <div className="lg:col-span-8 space-y-6">
                        
                        {/* Bagian 1: Alamat Penerima */}
                        <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
                            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                                <div className="flex items-center gap-2">
                                    <MapPin className="w-5 h-5 text-sky-600" />
                                    <h2 className="font-heading font-bold text-sm uppercase text-slate-900">1. Alamat Penerima / Lokasi Pasang</h2>
                                </div>
                                <Link href="/profile" className="text-xs text-sky-600 hover:underline font-bold">+ Kelola Buku Alamat</Link>
                            </div>

                            {/* Pilihan Buku Alamat Tersimpan */}
                            {savedAddresses.length > 0 && (
                                <div className="space-y-2">
                                    <label className="block font-bold text-slate-700 uppercase tracking-wider text-xs">Pilih dari Buku Alamat Tersimpan:</label>
                                    <div className="grid grid-cols-1 gap-2.5">
                                        {savedAddresses.map((addr) => {
                                            const isSelected = data.shipping_address.includes(addr.full_address);
                                            return (
                                                <div 
                                                    key={addr.id} 
                                                    onClick={() => handleSelectAddress(addr)}
                                                    className={`p-4 rounded-2xl border text-xs transition cursor-pointer flex items-start justify-between gap-3 ${
                                                        isSelected ? 'border-sky-500 bg-sky-50/60 shadow-xs' : 'border-slate-200 bg-slate-50/50 hover:bg-slate-100'
                                                    }`}
                                                >
                                                    <div>
                                                        <div className="font-bold text-slate-900 flex items-center gap-2 mb-1">
                                                            <span>{addr.recipient_name} ({addr.phone})</span>
                                                            {addr.is_default && <span className="bg-sky-600 text-white text-[9px] px-2 py-0.5 rounded-full uppercase">Utama</span>}
                                                        </div>
                                                        <p className="text-slate-600 leading-relaxed">{addr.full_address}</p>
                                                        {addr.city && (
                                                            <p className="text-slate-500 mt-1 font-medium">
                                                                Kota/Kab: {addr.city} {addr.postal_code && `(Kode Pos: ${addr.postal_code})`}
                                                            </p>
                                                        )}
                                                    </div>
                                                    {isSelected && <CheckCircle className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />}
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}

                            {/* Input Data Penerima */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-2">
                                <div>
                                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Nama Penerima</label>
                                    <input 
                                        type="text" 
                                        value={data.customer_name} 
                                        onChange={e => setData('customer_name', e.target.value)} 
                                        className="w-full rounded-2xl border-slate-200 px-4 py-3 text-xs focus:border-sky-500 focus:ring-sky-500 font-medium"
                                    />
                                    {errors.customer_name && <div className="text-rose-500 mt-1 font-semibold">{errors.customer_name}</div>}
                                </div>
                                <div>
                                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">No. WhatsApp Aktif</label>
                                    <input 
                                        type="text" 
                                        value={data.customer_phone} 
                                        onChange={e => setData('customer_phone', e.target.value)} 
                                        className="w-full rounded-2xl border-slate-200 px-4 py-3 text-xs focus:border-sky-500 focus:ring-sky-500 font-medium"
                                    />
                                    {errors.customer_phone && <div className="text-rose-500 mt-1 font-semibold">{errors.customer_phone}</div>}
                                </div>
                                <div className="sm:col-span-2">
                                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Email Tagihan Invoice</label>
                                    <input 
                                        type="email" 
                                        value={data.customer_email} 
                                        onChange={e => setData('customer_email', e.target.value)} 
                                        className="w-full rounded-2xl border-slate-200 px-4 py-3 text-xs focus:border-sky-500 focus:ring-sky-500 font-medium"
                                    />
                                    {errors.customer_email && <div className="text-rose-500 mt-1 font-semibold">{errors.customer_email}</div>}
                                </div>
                                <div className="sm:col-span-2">
                                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Alamat Lengkap Pengiriman</label>
                                    <textarea 
                                        rows="3" 
                                        value={data.shipping_address} 
                                        onChange={e => setData('shipping_address', e.target.value)} 
                                        placeholder="Nama jalan, gedung/patokan, RT/RW, Kecamatan, Kota, Kode Pos"
                                        className="w-full rounded-2xl border-slate-200 p-4 text-xs focus:border-sky-500 focus:ring-sky-500 font-medium"
                                    />
                                    {errors.shipping_address && <div className="text-rose-500 mt-1 font-semibold">{errors.shipping_address}</div>}
                                </div>
                            </div>
                        </div>

                        {/* Bagian 2: Kurir & Metode Pembayaran */}
                        <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
                            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
                                <Truck className="w-5 h-5 text-sky-600" />
                                <h2 className="font-heading font-bold text-sm uppercase text-slate-900">2. Kurir Ekspedisi & Metode Bayar</h2>
                            </div>

                            <div className="space-y-4 text-xs">
                                <div>
                                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Pilih Layanan Ekspedisi (Packing Aman Termasuk)</label>
                                    <select 
                                        value={data.shipping_courier}
                                        onChange={e => setData('shipping_courier', e.target.value)}
                                        className="w-full rounded-2xl border-slate-200 px-4 py-3 text-xs focus:border-sky-500 focus:ring-sky-500 font-medium bg-white"
                                    >
                                        <option>JNE Trucking / Kargo (Dropcore & Router)</option>
                                        <option>Sentral Cargo Express</option>
                                        <option>Pickup Langsung Gudang Bandung (Kopo/Cibaduyut)</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-2">Metode Pembayaran</label>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                        {['Transfer Bank BCA', 'QRIS (Semua E-Wallet)', 'Cash On Delivery (COD)'].map((method) => (
                                            <button
                                                key={method}
                                                type="button"
                                                onClick={() => setData('payment_method', method)}
                                                className={`p-3.5 rounded-2xl border text-center font-bold transition cursor-pointer ${
                                                    data.payment_method === method 
                                                        ? 'border-sky-500 bg-sky-50 text-sky-700 shadow-xs' 
                                                        : 'border-slate-200 bg-slate-50/50 text-slate-700 hover:bg-slate-100'
                                                }`}
                                            >
                                                {method}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Informasi Pembayaran QRIS */}
                                {data.payment_method === 'QRIS (Semua E-Wallet)' && (
                                    <div className="p-5 rounded-2xl bg-sky-50/50 border border-sky-200 flex flex-col items-center text-center space-y-3 animate-fade-in">
                                        <div className="flex items-center gap-2 text-sky-800 font-bold">
                                            <QrCode className="w-5 h-5 text-sky-600" />
                                            <span>Scan QR Code QRIS untuk Pembayaran</span>
                                        </div>
                                        <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-200 inline-block">
                                            <img 
                                                src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=NETMARKET-QRIS-PAYMENT" 
                                                alt="QRIS QR Code" 
                                                className="w-40 h-40 object-contain mx-auto"
                                            />
                                        </div>
                                        <p className="text-[11px] text-slate-500">Scan menggunakan GoPay, OVO, DANA, BCA Mobile, atau ShopeePay.</p>
                                    </div>
                                )}

                                {/* Informasi Pembayaran COD */}
                                {data.payment_method === 'Cash On Delivery (COD)' && (
                                    <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 flex items-center gap-3 animate-fade-in text-amber-900">
                                        <Banknote className="w-6 h-6 text-amber-600 shrink-0" />
                                        <div className="text-xs font-semibold">
                                            Tolong siapkan uang sejumlah <strong className="text-amber-950 underline">{formatRupiah(totalTagihan)}</strong> saat kurir tiba di lokasi.
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Ringkasan Troli & Tombol Proses */}
                    <div className="lg:col-span-4">
                        <div className="bg-white rounded-[2rem] p-6 border border-slate-200 shadow-sm space-y-4 sticky top-28">
                            <h2 className="text-sm font-heading font-bold uppercase text-slate-900 pb-3 border-b border-slate-100 flex items-center gap-2">
                                <Package className="w-4 h-4 text-sky-600" />
                                <span>Ringkasan Troli</span>
                            </h2>
                            <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                                {cart.map(item => (
                                    <div key={item.id} className="flex justify-between items-center text-xs gap-2">
                                        <div className="truncate flex-1">
                                            <div className="font-bold text-slate-800 truncate">{item.title}</div>
                                            <div className="text-[10px] text-slate-400">{item.quantity} x {formatRupiah(item.price)}</div>
                                        </div>
                                        <div className="font-extrabold text-slate-900">{formatRupiah(item.price * item.quantity)}</div>
                                    </div>
                                ))}
                            </div>

                            <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
                                <div className="flex justify-between text-slate-600">
                                    <span>Subtotal Hardware:</span>
                                    <span className="font-bold text-slate-900">{formatRupiah(subtotal)}</span>
                                </div>
                                <div className="flex justify-between text-slate-600">
                                    <span>Ongkos Kirim / Kargo:</span>
                                    <span className="font-bold text-slate-900">{formatRupiah(35000)}</span>
                                </div>
                                <div className="flex justify-between text-slate-900 text-sm font-black pt-2 border-t border-slate-100">
                                    <span>Total Tagihan:</span>
                                    <span className="text-sky-600">{formatRupiah(totalTagihan)}</span>
                                </div>
                            </div>

                            <div className="pt-2">
                                <button 
                                    type="submit" 
                                    disabled={processing}
                                    className="w-full bg-sky-600 hover:bg-sky-500 text-white font-bold py-3.5 rounded-full flex items-center justify-center gap-2 text-xs uppercase tracking-wider shadow-lg shadow-sky-600/30 transition cursor-pointer disabled:opacity-50"
                                >
                                    <span>{processing ? 'Memproses Pesanan...' : 'Bayar & Proses Pesanan'}</span> 
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </StorefrontLayout>
    );
}