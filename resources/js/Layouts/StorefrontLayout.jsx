import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { ShoppingBag, Wifi, User, LogOut, Menu, X, ShieldAlert, Package, PhoneCall, MapPin, Clock } from 'lucide-react';
import { useCart } from '@/Contexts/CartContext';

export default function StorefrontLayout({ auth, title, showCartButton = true, showLogoutButton = true, children }) {
    const { totalCount, subtotal } = useCart();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const formatRupiah = (val) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val || 0);
    };

    const handleLogout = () => {
        router.post('/logout');
    };

    const isAdmin = auth?.user?.role === 'admin';

    return (
        <div className="min-h-screen flex flex-col bg-[#F8FAFC] font-sans text-slate-800 antialiased selection:bg-sky-500 selection:text-white relative overflow-x-hidden">
            <Head title={title ? `${title} - NetMarket` : "NetMarket - Spesialis Perangkat Jaringan & Fiber Optic"} />

            <header className="fixed top-4 left-0 right-0 z-50 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pointer-events-none transition-all duration-300">
                <div className="hidden md:flex pointer-events-auto bg-white/95 backdrop-blur-2xl text-slate-800 rounded-full px-6 py-3 shadow-2xl items-center justify-between text-xs font-semibold border border-white/60 relative">
                    <div className="flex items-center gap-3.5 text-[11px] text-slate-600 font-sans">
                        <div className="flex items-center gap-1.5 font-medium text-slate-700">
                            <Clock className="w-3.5 h-3.5 text-sky-600" />
                            <span>Buka Setiap Hari <strong className="font-semibold text-slate-900">08.00 - 17.00</strong></span>
                        </div>
                        <span className="text-slate-200">|</span>
                        <div className="flex items-center gap-1.5 text-slate-500 font-normal">
                            <MapPin className="w-3.5 h-3.5 text-sky-600" />
                            <span>Pengiriman dari <strong className="font-semibold text-slate-700">Bandung</strong></span>
                        </div>
                    </div>

                    <Link href="/" className="absolute left-1/2 -translate-x-1/2 -top-1 flex flex-col items-center group">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 text-white flex items-center justify-center font-heading font-black text-xl shadow-xl shadow-sky-500/30 border-4 border-white group-hover:scale-105 transition duration-300">
                            <Wifi className="w-6 h-6 stroke-[2.5]" />
                        </div>
                    </Link>

                    <div className="flex items-center gap-3">
                        {auth?.user ? (
                            <div className="flex items-center gap-3 font-sans">
                                {isAdmin && (
                                    <Link href="/admin/dashboard" className="bg-sky-600 hover:bg-sky-500 text-white px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase flex items-center gap-1.5 shadow-sm">
                                        <ShieldAlert className="w-3.5 h-3.5" /> Admin
                                    </Link>
                                )}

                                {!isAdmin && typeof window !== 'undefined' && window.location.pathname === '/' && (
                                    <Link href="/my-orders" className="hover:text-sky-600 transition flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                                        <Package className="w-4 h-4 text-sky-600" />
                                        <span>Pesanan Saya</span>
                                    </Link>
                                )}

                                <Link href="/profile" className="hover:text-sky-600 transition flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                                    <User className="w-4 h-4 text-sky-600" />
                                    <span>{auth.user.name}</span>
                                </Link>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2 font-semibold text-xs text-slate-700 font-sans">
                                <Link href="/login" className="hover:text-sky-600 transition">Masuk</Link>
                                <span className="text-slate-300">/</span>
                                <Link href="/register" className="text-sky-600 hover:underline">Daftar</Link>
                            </div>
                        )}

                        {auth?.user && showCartButton && !isAdmin && (
                            <Link href="/cart" className="bg-sky-600 hover:bg-sky-500 text-white px-4 py-1.5 rounded-full flex items-center gap-2 transition shadow-md shadow-sky-600/30 font-sans cursor-pointer">
                                <ShoppingBag className="w-3.5 h-3.5" />
                                <span className="text-[11px] font-bold">{formatRupiah(subtotal)} ({totalCount})</span>
                            </Link>
                        )}

                        {auth?.user && showLogoutButton && (
                            <button type="button" onClick={handleLogout} className="bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white border border-rose-200 p-2 rounded-full transition cursor-pointer flex items-center justify-center shadow-xs" title="Keluar">
                                <LogOut className="w-3.5 h-3.5" />
                            </button>
                        )}
                    </div>
                </div>

                <div className="flex md:hidden pointer-events-auto bg-white/95 backdrop-blur-xl text-slate-800 rounded-2xl px-4 py-3 shadow-xl items-center justify-between border border-white/60">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-sky-600 text-white flex items-center justify-center font-black">
                            <Wifi className="w-4 h-4" />
                        </div>
                        <span className="font-heading font-black text-sm tracking-tight text-slate-900">NETMARKET</span>
                    </Link>

                    <div className="flex items-center gap-2">
                        {auth?.user && showCartButton && !isAdmin && (
                            <Link href="/cart" className="bg-sky-600 text-white p-2 rounded-full cursor-pointer relative">
                                <ShoppingBag className="w-4 h-4" />
                                {totalCount > 0 && (
                                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-600 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                                        {totalCount}
                                    </span>
                                )}
                            </Link>
                        )}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="p-2 rounded-xl bg-slate-100 text-slate-700 cursor-pointer flex items-center justify-center w-9 h-9"
                            aria-label="Buka menu"
                        >
                            <span className="relative w-4 h-3.5 flex flex-col justify-between">
                                <span className={`block h-[2px] w-full bg-slate-700 rounded-full transition-all duration-300 origin-center ${mobileMenuOpen ? 'rotate-45 translate-y-[6px]' : ''}`} />
                                <span className={`block h-[2px] w-full bg-slate-700 rounded-full transition-all duration-300 ${mobileMenuOpen ? 'opacity-0 scale-x-0' : 'opacity-100 scale-x-100'}`} />
                                <span className={`block h-[2px] w-full bg-slate-700 rounded-full transition-all duration-300 origin-center ${mobileMenuOpen ? '-rotate-45 -translate-y-[6px]' : ''}`} />
                            </span>
                        </button>
                    </div>
                </div>

                {mobileMenuOpen && (
                    <div className="md:hidden pointer-events-auto mt-3 bg-white rounded-2xl p-4 shadow-xl text-slate-800 text-xs font-semibold space-y-3 border border-slate-200 font-sans animate-fade-in origin-top">
                        {auth?.user ? (
                            <div className="space-y-3 pb-3 border-b border-slate-100">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <div className="font-bold text-slate-900">{auth.user.name}</div>
                                        <div className="text-[10px] text-slate-400 font-normal">{auth.user.email}</div>
                                    </div>
                                    {showLogoutButton && (
                                        <button onClick={handleLogout} className="text-rose-600 font-bold cursor-pointer">
                                            Logout
                                        </button>
                                    )}
                                </div>
                                {isAdmin && (
                                    <Link href="/admin/dashboard" onClick={() => setMobileMenuOpen(false)} className="w-full bg-sky-600 text-white font-bold py-2.5 rounded-xl flex items-center justify-center gap-2 uppercase text-[11px]">
                                        <ShieldAlert className="w-3.5 h-3.5" /> Dashboard Admin
                                    </Link>
                                )}
                                <Link href="/profile" onClick={() => setMobileMenuOpen(false)} className="block text-slate-600 hover:text-sky-600 pt-1 text-[11px]">
                                    Pengaturan Profil & Buku Alamat
                                </Link>
                            </div>
                        ) : (
                            <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-100 text-center">
                                <Link href="/login" className="bg-slate-100 py-2 rounded-xl text-slate-800 font-bold">Masuk</Link>
                                <Link href="/register" className="bg-sky-600 text-white py-2 rounded-xl font-bold">Daftar</Link>
                            </div>
                        )}
                        <div className="flex flex-col space-y-2.5 pt-1 font-heading text-slate-700">
                            <Link href="/#katalog" onClick={() => setMobileMenuOpen(false)}>Katalog Hardware</Link>
                            <Link href="/#flash-deal" onClick={() => setMobileMenuOpen(false)}>Promo Grosir</Link>
                            <Link href="/#faq" onClick={() => setMobileMenuOpen(false)}>Tanya Jawab (FAQ)</Link>
                        </div>
                    </div>
                )}
            </header>

            <main className="flex-1 pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
                {children}
            </main>

            <footer className="mt-auto bg-[#0A1128] text-slate-400 text-xs py-12 w-full font-sans">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <div className="flex items-center gap-2 mb-3 text-white font-heading font-black text-lg">
                            <div className="w-7 h-7 rounded-xl bg-sky-600 text-white flex items-center justify-center text-xs font-black">
                                <Wifi className="w-4 h-4" />
                            </div>
                            NETMARKET
                        </div>
                        <p className="text-slate-400 text-xs leading-relaxed font-normal">
                            Penyedia resmi konverter fiber optik HTB, routerboard, dropcore 3 seling, dan perlengkapan ISP di Indonesia.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-white font-heading font-bold mb-3 uppercase text-[11px] tracking-wider">Kategori Populer</h4>
                        <ul className="space-y-1.5 text-slate-400 font-normal">
                            <li>HTB Media Converter Optik</li>
                            <li>MikroTik Core RouterBOARD</li>
                            <li>Modem ONU XPON Hybrid</li>
                            <li>Kabel Dropcore 1 Core 3 Seling</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-heading font-bold mb-3 uppercase text-[11px] tracking-wider">Layanan Pelanggan</h4>
                        <ul className="space-y-1.5 text-slate-400 font-normal">
                            <li>Pemesanan Grosir / Rollan Drum</li>
                            <li>Garansi Ganti Unit Baru 7 Hari</li>
                            <li>Pengiriman Ekspedisi Kargo Cepat</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-heading font-bold mb-3 uppercase text-[11px] tracking-wider">Workshop Bandung</h4>
                        <p className="text-slate-400 leading-relaxed mb-2 font-normal">
                            Kopo & Cibaduyut, Kota Bandung, Jawa Barat.
                        </p>
                        <div className="inline-flex items-center gap-1.5 bg-sky-600 text-white px-3 py-1 rounded-full font-bold text-xs shadow-sm">
                            <PhoneCall className="w-3.5 h-3.5" />
                            <span>WA: 0812-3456-7890</span>
                        </div>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 border-t border-slate-800 text-center text-slate-500 text-[11px]">
                    © 2026 NetMarket Hardware Network. Maulanasya.
                </div>
            </footer>
        </div>
    );
}