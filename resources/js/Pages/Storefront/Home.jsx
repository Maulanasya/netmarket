import React, { useState, useEffect } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { 
    Search, 
    ShoppingBag, 
    ShieldCheck, 
    Truck, 
    RotateCcw, 
    Star, 
    ChevronRight, 
    ChevronLeft, 
    ArrowRight, 
    LogOut, 
    Wifi, 
    MessageSquare, 
    User, 
    HelpCircle, 
    Flame, 
    ShieldAlert, 
    Package, 
    Clock, 
    Layers, 
    CheckCircle2 
} from 'lucide-react';
import { useCart } from '@/Contexts/CartContext';

export default function Home({ 
    auth, 
    categories = [], 
    sliderProducts = [],
    flashSaleProducts = [], 
    featuredProducts = [], 
    allProducts = [] 
}) {
    const { totalCount, subtotal } = useCart();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const isAdmin = auth?.user?.role === 'admin';

    // Fallback data jika sliderProducts belum terisi dari backend
    const defaultSlides = [
        {
            tag: 'CORE TRANSCEIVER 2026',
            title: 'HTB GIGABIT 4 FO + 2 LAN',
            priceTag: 'Rp 175.000',
            desc: 'Solusi estafet transmisi optik multi-arah hemat switch hub. Single-core SC laser stabil anti-interferensi petir 24/7.',
            img: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1000&q=80',
            slug: 'htb-gigabit-4fo-2lan'
        },
        {
            tag: 'CORE GATEWAY ISP',
            title: 'MIKROTIK RB750Gr3 hEX',
            priceTag: 'Rp 845.000',
            desc: 'Bertenaga 5 port Gigabit LAN untuk server voucheran, load balancing failover, serta manajemen antrean bandwidth presisi tinggi.',
            img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80',
            slug: 'mikrotik-hex-rb750gr3'
        }
    ];

    // Format angka ke mata uang Rupiah
    const formatRupiah = (val) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val || 0);
    };

    // Mapping 2 produk terlaris dari backend ke format tampilan slider
    const dynamicSlides = (sliderProducts.length > 0 ? sliderProducts.slice(0, 2) : featuredProducts.slice(0, 2)).map((p) => {
        const lowestPrice = p.variants && p.variants.length > 0 
            ? Math.min(...p.variants.map(v => Number(v.price))) 
            : p.price;

        return {
            tag: p.category?.name ? p.category.name.toUpperCase() : 'PRODUK UNGGULAN',
            title: p.title,
            priceTag: formatRupiah(lowestPrice),
            desc: p.description || 'Perangkat jaringan berkualitas tinggi dengan performa handal dan stabil.',
            img: p.image_url || 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1000&q=80',
            slug: p.slug
        };
    });

    // Gunakan slide dinamis jika ada, jika tidak gunakan defaultSlides
    const activeHeroSlides = dynamicSlides.length > 0 ? dynamicSlides : defaultSlides;
    
    const [currentSlide, setCurrentSlide] = useState(0);

    // Efek transisi otomatis untuk slider hero setiap 5 detik
    useEffect(() => {
        if (activeHeroSlides.length <= 1) return;
        const slideInterval = setInterval(() => {
            setCurrentSlide(prev => (prev === activeHeroSlides.length - 1 ? 0 : prev + 1));
        }, 5000);

        return () => clearInterval(slideInterval);
    }, [activeHeroSlides.length]);

    // Handler proses keluar sesi (logout)
    const handleLogout = () => {
        router.post('/logout');
    };

    // Handler gulir halaman halus (smooth scroll)
    const handleSmoothScroll = (e, targetId) => {
        e.preventDefault();
        setMobileMenuOpen(false);
        if (targetId === '#') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }
        const element = document.querySelector(targetId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    // Filter produk berdasarkan pencarian dan kategori yang dipilih
    const filteredProducts = (allProducts || []).filter(p => {
        const matchesCategory = selectedCategory === 'all' || p.category_id === Number(selectedCategory);
        const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="min-h-screen flex flex-col bg-[#F8FAFC] font-sans text-slate-800 antialiased selection:bg-sky-500 selection:text-white relative overflow-x-hidden">
            <Head title="NetMarket - Spesialis Perangkat Jaringan & Fiber Optic" />

            {/* Navigasi Header Utama (Floating Navbar) */}
            <header className="fixed top-4 left-0 right-0 z-50 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pointer-events-none transition-all duration-300">
                
                {/* Navbar Desktop */}
                <nav className="hidden md:flex pointer-events-auto bg-white/95 backdrop-blur-2xl text-slate-800 rounded-full px-6 py-3 shadow-2xl items-center justify-between text-xs font-semibold border border-white/60 relative">
                    <div className="flex items-center gap-3.5 text-[11px] text-slate-600 font-sans">
                        <div className="flex items-center gap-1.5 font-medium text-slate-700">
                            <Clock className="w-3.5 h-3.5 text-sky-600" />
                            <span>Buka Setiap Hari <strong className="font-semibold text-slate-900">08.00 - 17.00</strong></span>
                        </div>
                        <span className="text-slate-200">|</span>
                        <span className="text-slate-500 font-normal">
                            Pengiriman dari <strong className="font-semibold text-slate-700">Bandung</strong>
                        </span>
                    </div>

                    <Link href="/" className="absolute left-1/2 -translate-x-1/2 -top-1 flex flex-col items-center group">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 text-white flex items-center justify-center font-heading font-black text-xl shadow-xl shadow-sky-500/30 border-4 border-white group-hover:scale-105 transition duration-300">
                            <Wifi className="w-6 h-6 stroke-[2.5]" />
                        </div>
                    </Link>

                    <div className="flex items-center gap-3">
                        {auth?.user ? (
                            <div className="flex items-center gap-2 font-sans">
                                {isAdmin && (
                                    <Link href="/admin/dashboard" className="bg-sky-600 hover:bg-sky-500 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase flex items-center gap-1 shadow-sm">
                                        <ShieldAlert className="w-3.5 h-3.5" /> Admin
                                    </Link>
                                )}

                                {!isAdmin && (
                                    <Link href="/my-orders" className="hover:text-sky-600 transition flex items-center gap-1 text-xs font-semibold text-slate-800">
                                        <Package className="w-3.5 h-3.5 text-sky-600" />
                                        <span>Pesanan Saya</span>
                                    </Link>
                                )}

                                <Link href="/profile" className="hover:text-sky-600 transition flex items-center gap-1 text-xs font-semibold text-slate-800">
                                    <User className="w-3.5 h-3.5 text-sky-600" />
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

                        {auth?.user && !isAdmin && (
                            <Link href="/cart" className="bg-sky-600 hover:bg-sky-500 text-white px-4 py-1.5 rounded-full flex items-center gap-2 transition shadow-md shadow-sky-600/30 font-sans cursor-pointer">
                                <ShoppingBag className="w-3.5 h-3.5" />
                                <span className="text-[11px] font-bold">{formatRupiah(subtotal)} ({totalCount})</span>
                            </Link>
                        )}

                        {auth?.user && (
                            <button type="button" onClick={handleLogout} className="bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white border border-rose-200 p-2 rounded-full transition cursor-pointer flex items-center justify-center" title="Keluar">
                                <LogOut className="w-3.5 h-3.5" />
                            </button>
                        )}
                    </div>
                </nav>

                {/* Navbar Mobile */}
                <nav className="flex md:hidden pointer-events-auto bg-white/95 backdrop-blur-xl text-slate-800 rounded-2xl px-4 py-3 shadow-xl items-center justify-between border border-white/60">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-sky-600 text-white flex items-center justify-center font-black">
                            <Wifi className="w-4 h-4" />
                        </div>
                        <span className="font-heading font-black text-sm tracking-tight text-slate-900">NETMARKET</span>
                    </Link>

                    <div className="flex items-center gap-2">
                        {auth?.user && !isAdmin && (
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
                </nav>

                {/* Menu Dropdown Mobile */}
                {mobileMenuOpen && (
                    <div className="md:hidden pointer-events-auto mt-3 bg-white rounded-2xl p-4 shadow-xl text-slate-800 text-xs font-semibold space-y-3 border border-slate-200 font-sans animate-fade-in origin-top">
                        {auth?.user ? (
                            <div className="space-y-3 pb-3 border-b border-slate-100">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <div className="font-bold text-slate-900">{auth.user.name}</div>
                                        <div className="text-[10px] text-slate-400 font-normal">{auth.user.email}</div>
                                    </div>
                                    <button onClick={handleLogout} className="text-rose-600 font-bold cursor-pointer">
                                        Logout
                                    </button>
                                </div>

                                {isAdmin && (
                                    <Link 
                                        href="/admin/dashboard" 
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="w-full bg-sky-600 hover:bg-sky-500 text-white font-bold py-2.5 rounded-xl flex items-center justify-center gap-2 uppercase tracking-wider text-[11px] shadow-sm transition"
                                    >
                                        <ShieldAlert className="w-3.5 h-3.5" /> Dashboard Admin
                                    </Link>
                                )}

                                {!isAdmin && (
                                    <Link 
                                        href="/my-orders" 
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-2.5 rounded-xl flex items-center justify-center gap-2 uppercase tracking-wider text-[11px] transition"
                                    >
                                        <Package className="w-3.5 h-3.5 text-sky-600" /> Pesanan Saya
                                    </Link>
                                )}

                                <Link 
                                    href="/profile" 
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block text-slate-600 hover:text-sky-600 pt-1 text-[11px]"
                                >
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
                            <a href="#katalog" onClick={(e) => handleSmoothScroll(e, '#katalog')} className="hover:text-sky-600 transition">Katalog Hardware</a>
                            <a href="#flash-deal" onClick={(e) => handleSmoothScroll(e, '#flash-deal')} className="hover:text-sky-600 transition">Promo Grosir</a>
                            <a href="#faq" onClick={(e) => handleSmoothScroll(e, '#faq')} className="hover:text-sky-600 transition">Tanya Jawab (FAQ)</a>
                        </div>
                    </div>
                )}
            </header>

            {/* Bagian Hero & Banner Slider 2 Produk Terlaris */}
            <div className="bg-gradient-to-b from-[#0A1128] via-[#101F42] to-[#0A1128] text-white pt-24 pb-28 sm:pb-36 lg:pb-44 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-30">
                    <div className="hidden md:flex items-center justify-center gap-8 text-xs font-heading font-bold uppercase tracking-wider text-slate-300 pt-2 mb-4">
                        {[
                            { label: 'BERANDA', href: '#' },
                            { label: 'KATALOG HARDWARE', href: '#katalog' },
                            { label: 'PROMO GROSIR', href: '#flash-deal' },
                            { label: 'BANTUAN & FAQ', href: '#faq' }
                        ].map((menu, idx) => (
                            <a 
                                key={idx} 
                                href={menu.href} 
                                onClick={(e) => handleSmoothScroll(e, menu.href)}
                                className="relative py-1 text-slate-300 hover:text-sky-400 transition-all duration-300 group cursor-pointer"
                            >
                                {menu.label}
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-sky-400 transition-all duration-300 group-hover:w-full rounded-full shadow-[0_0_8px_rgba(56,189,248,0.8)]" />
                            </a>
                        ))}
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 relative z-20">
                    <div className="relative w-full rounded-[2rem] overflow-hidden bg-[#0A1128] border border-slate-800 shadow-2xl group">
                        <div 
                            className="flex transition-transform duration-700 ease-in-out h-full"
                            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                        >
                            {activeHeroSlides.map((slide, index) => (
                                <div key={index} className="w-full shrink-0 flex flex-col md:flex-row items-center justify-between gap-8 p-8 sm:p-12 lg:p-16 bg-gradient-to-r from-transparent to-[#101F42]/60">
                                    <div className="max-w-xl z-10 text-center md:text-left">
                                        <span className="inline-block bg-sky-600 text-white text-[10px] font-bold px-2.5 py-1 rounded uppercase tracking-wider mb-4 font-sans shadow-sm">
                                            {slide.tag}
                                        </span>
                                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-white leading-tight mb-3 uppercase">
                                            {slide.title}
                                        </h1>
                                        <div className="text-2xl sm:text-3xl font-extrabold text-sky-400 mb-4 tracking-tight font-sans">
                                            {slide.priceTag}
                                        </div>
                                        <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-8 max-w-md font-sans mx-auto md:mx-0 line-clamp-3">
                                            {slide.desc}
                                        </p>
                                        <div className="flex items-center justify-center md:justify-start gap-3 font-sans">
                                            <Link href={`/product/${slide.slug}`} className="bg-sky-600 hover:bg-sky-500 text-white font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition duration-300 hover:scale-105 shadow-md shadow-sky-600/30">
                                                Beli Sekarang
                                            </Link>
                                            <Link href={`/product/${slide.slug}`} className="bg-slate-800 hover:bg-slate-700 text-white font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition duration-300">
                                                Lihat Detail
                                            </Link>
                                        </div>
                                    </div>

                                    <div className="relative w-full max-w-sm lg:max-w-md z-10 hidden sm:block shrink-0">
                                        <img 
                                            src={slide.img} 
                                            alt={slide.title} 
                                            className="w-full h-64 lg:h-72 object-cover rounded-2xl shadow-lg border border-slate-700/50 transform transition duration-700 hover:scale-[1.02]"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Tombol Panah Navigasi Slider */}
                        <button 
                            onClick={() => setCurrentSlide(prev => prev === 0 ? activeHeroSlides.length - 1 : prev - 1)} 
                            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-sky-600 text-white flex items-center justify-center backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer shadow-lg z-20"
                            aria-label="Slide sebelumnya"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button 
                            onClick={() => setCurrentSlide(prev => prev === activeHeroSlides.length - 1 ? 0 : prev + 1)} 
                            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-sky-600 text-white flex items-center justify-center backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer shadow-lg z-20"
                            aria-label="Slide berikutnya"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>

                        {/* Indikator Titik (Dots) */}
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
                            {activeHeroSlides.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentSlide(idx)}
                                    className={`h-2 rounded-full transition-all duration-500 cursor-pointer ${
                                        currentSlide === idx ? 'w-6 bg-sky-500 shadow-[0_0_8px_rgba(14,165,233,0.8)]' : 'w-2 bg-white/30 hover:bg-white/60'
                                    }`}
                                    aria-label={`Slide ${idx + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Efek Ombak Transisi */}
                <div className="w-full overflow-hidden leading-none z-25 absolute bottom-0 left-0 right-0 pointer-events-none">
                    <svg className="block w-[200%] h-16 sm:h-24 text-[#F8FAFC] animate-wave" viewBox="0 0 2880 120" preserveAspectRatio="none">
                        <path d="M0,30 C360,90 720,120 1080,60 C1440,0 1800,0 2160,50 C2520,100 2700,80 2880,40 L2880,120 L0,120 Z" fill="currentColor" />
                    </svg>
                </div>
            </div>

            {/* Bagian Keunggulan Toko */}
            <section id="keunggulan" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6 mb-8 w-full relative z-30 font-sans">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                    <div className="bg-sky-600 text-white p-5 sm:p-6 rounded-3xl shadow-md flex items-center gap-4 transition duration-300 hover:-translate-y-1">
                        <ShieldCheck className="w-8 h-8 shrink-0 bg-white/20 p-1.5 rounded-2xl" />
                        <div>
                            <h3 className="font-heading font-bold text-xs sm:text-sm uppercase">100% Original & QC Port</h3>
                            <p className="text-[11px] sm:text-xs text-white/90 mt-0.5">Semua modul optik diuji redaman laser.</p>
                        </div>
                    </div>
                    <div className="bg-[#101F42] text-white p-5 sm:p-6 rounded-3xl shadow-md flex items-center gap-4 border border-slate-700 transition duration-300 hover:-translate-y-1">
                        <Truck className="w-8 h-8 shrink-0 bg-white/10 text-sky-400 p-1.5 rounded-2xl" />
                        <div>
                            <h3 className="font-heading font-bold text-xs sm:text-sm uppercase">Pengiriman Cepat Kargo</h3>
                            <p className="text-[11px] sm:text-xs text-slate-300 mt-0.5">Packing drum kabel & HTB ke seluruh kota.</p>
                        </div>
                    </div>
                    <div className="bg-slate-700 text-white p-5 sm:p-6 rounded-3xl shadow-md flex items-center gap-4 transition duration-300 hover:-translate-y-1">
                        <RotateCcw className="w-8 h-8 shrink-0 bg-white/20 p-1.5 rounded-2xl" />
                        <div>
                            <h3 className="font-heading font-bold text-xs sm:text-sm uppercase">Garansi Tukar 7 Hari</h3>
                            <p className="text-[11px] sm:text-xs text-white/90 mt-0.5">Klaim langsung ganti baru jika bermasalah.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Bagian Flash Deals */}
            <section id="flash-deal" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 w-full font-sans">
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-3 border-b border-slate-100">
                        <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
                                <Flame className="w-5 h-5" />
                            </div>
                            <div>
                                <h2 className="text-base sm:text-lg font-heading font-extrabold uppercase tracking-tight text-slate-900">
                                    Flash Deals Hari Ini
                                </h2>
                                <p className="text-xs text-slate-500">Harga spesial grosir khusus pemesanan hari ini</p>
                            </div>
                        </div>
                        <span className="text-xs font-bold text-rose-600 bg-rose-50 border border-rose-200 px-3 py-1 rounded-full self-start sm:self-auto font-sans">
                            BERAKHIR DALAM 23:59:59
                        </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                        {(flashSaleProducts || []).slice(0, 3).map((p) => (
                            <div key={p.id} className="bg-slate-50/70 rounded-3xl p-4 sm:p-5 border border-slate-200 hover:border-sky-500 hover:bg-white hover:shadow-xl transition duration-300 flex flex-col justify-between group">
                                <div>
                                    <div className="relative aspect-4/3 rounded-2xl overflow-hidden bg-white mb-3 border border-slate-100">
                                        <Link href={`/product/${p.slug}`} className="block w-full h-full">
                                            <img src={p.image_url} alt="" className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                                        </Link>
                                        <span className="absolute top-2 left-2 bg-rose-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase shadow-xs">
                                            Hemat {p.discount_percent}%
                                        </span>
                                    </div>

                                    <div className="text-[10px] font-bold text-sky-600 uppercase mb-1">{p.category?.name}</div>
                                    <Link href={`/product/${p.slug}`}>
                                        <h3 className="font-heading font-bold text-xs text-slate-900 line-clamp-2 leading-snug mb-2 group-hover:text-sky-600 transition">
                                            {p.title}
                                        </h3>
                                    </Link>
                                    
                                    <div className="flex items-center gap-1 text-amber-500 text-xs mb-3">
                                        <Star className="w-3.5 h-3.5 fill-current" />
                                        <span className="font-bold text-slate-700">{p.rating}</span>
                                    </div>
                                </div>

                                <div className="pt-3 border-t border-slate-200/80">
                                    <div className="flex items-baseline gap-2 mb-3">
                                        <div className="text-sm font-extrabold text-slate-900 tracking-tight">
                                            {p.variants && p.variants.length > 0 ? (
                                                <span className="text-xs font-bold text-slate-700">
                                                    Mulai <strong className="text-slate-900">{formatRupiah(Math.min(...p.variants.map(v => v.price)))}</strong>
                                                </span>
                                            ) : (
                                                formatRupiah(p.price)
                                            )}
                                        </div>
                                        {p.original_price && !p.variants?.length && (
                                            <span className="text-[10px] text-slate-400 line-through font-normal">{formatRupiah(p.original_price)}</span>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-1 text-center text-xs">
                                        <Link href={`/product/${p.slug}`} className="bg-slate-900 hover:bg-sky-600 text-white font-semibold py-2.5 rounded-full transition">Lihat Detail Produk</Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Bagian Utama Katalog & Filter Samping */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 mb-16 font-sans">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    
                    {/* Sidebar Pencarian & Kategori */}
                    <aside className="lg:col-span-3 space-y-6">
                        <div className="bg-white p-4 sm:p-5 rounded-3xl shadow-sm border border-slate-200">
                            <div className="relative">
                                <input 
                                    type="text" 
                                    value={searchQuery} 
                                    onChange={e => setSearchQuery(e.target.value)} 
                                    placeholder="Cari perangkat..." 
                                    className="w-full text-xs rounded-full border-slate-200 pl-4 pr-9 py-2.5 focus:border-sky-500 focus:ring-sky-500 font-sans" 
                                />
                                <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
                            </div>
                        </div>

                        <div className="bg-white p-5 sm:p-6 rounded-3xl shadow-sm border border-slate-200">
                            <h3 className="font-heading font-bold text-xs uppercase tracking-wider text-slate-900 mb-3 pb-2 border-b border-slate-100 flex items-center gap-1.5">
                                <Layers className="w-3.5 h-3.5 text-sky-600" />
                                <span>Kategori Perangkat</span>
                            </h3>
                            <ul className="space-y-1 text-xs">
                                <li>
                                    <button onClick={() => setSelectedCategory('all')} className={`w-full text-left py-2 px-3 rounded-xl transition flex justify-between cursor-pointer ${selectedCategory === 'all' ? 'text-sky-600 font-bold bg-sky-50' : 'text-slate-600 hover:bg-slate-50'}`}>
                                        <span>Semua Kategori</span>
                                        <span className="text-[10px] text-slate-400">({allProducts.length})</span>
                                    </button>
                                </li>
                                {categories.map(c => (
                                    <li key={c.id}>
                                        <button onClick={() => setSelectedCategory(String(c.id))} className={`w-full text-left py-2 px-3 rounded-xl transition cursor-pointer ${selectedCategory === String(c.id) ? 'text-sky-600 font-bold bg-sky-50' : 'text-slate-600 hover:bg-slate-50'}`}>
                                            <span>{c.name}</span>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="bg-gradient-to-br from-[#0A1128] to-[#101F42] text-white p-6 rounded-3xl shadow-md text-center border border-slate-700/60">
                            <div className="w-12 h-12 rounded-2xl bg-sky-500/20 text-sky-400 flex items-center justify-center mx-auto mb-3 border border-sky-400/30">
                                <MessageSquare className="w-6 h-6" />
                            </div>
                            <h4 className="font-heading font-bold text-sm uppercase">Konsultasi Topologi</h4>
                            <p className="text-xs text-slate-300 mt-1 mb-4 leading-relaxed font-normal">
                                Bingung estimasi dropcore atau modul HTB untuk jaringan Anda? Konsultasikan gratis ke tim kami.
                            </p>
                            <a 
                                href="https://wa.me/6281234567890" 
                                target="_blank" 
                                rel="noreferrer"
                                className="inline-flex items-center justify-center gap-1.5 bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs px-6 py-2.5 rounded-full uppercase tracking-wider transition shadow-lg shadow-sky-600/30"
                            >
                                <span>WhatsApp CS</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                            </a>
                        </div>
                    </aside>

                    {/* Grid Produk Katalog */}
                    <main id="katalog" className="lg:col-span-9 space-y-8">
                        <div>
                            <div className="flex items-center justify-between mb-4 pb-2 border-b-2 border-sky-600">
                                <h2 className="text-base font-heading font-extrabold uppercase tracking-tight text-slate-900">
                                    Katalog Hardware Ready Stock
                                </h2>
                                <span className="text-xs font-semibold text-slate-500">{filteredProducts.length} Perangkat</span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
                                {filteredProducts.map((p) => (
                                    <div key={p.id} className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200 shadow-sm hover:shadow-xl hover:border-sky-500 transition duration-300 flex flex-col justify-between group">
                                        <div>
                                            <div className="relative aspect-4/3 rounded-2xl overflow-hidden bg-slate-50 mb-3 border border-slate-100">
                                                <Link href={`/product/${p.slug}`}>
                                                    <img src={p.image_url} alt="" className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                                                </Link>
                                            </div>
                                            <div className="text-[10px] font-bold text-sky-600 uppercase mb-1">{p.category?.name}</div>
                                            <Link href={`/product/${p.slug}`}>
                                                <h3 className="font-heading font-bold text-xs text-slate-900 line-clamp-2 mb-2 group-hover:text-sky-600 transition">{p.title}</h3>
                                            </Link>

                                            {p.specs && (
                                                <div className="space-y-1 mb-3">
                                                    {Object.entries(p.specs).slice(0, 2).map(([k, v]) => (
                                                        <div key={k} className="text-[10px] bg-slate-50 px-2.5 py-1 rounded-lg text-slate-600 flex justify-between border border-slate-100 font-medium">
                                                            <span className="text-slate-400">{k}:</span>
                                                            <span className="font-semibold truncate max-w-[120px] text-slate-700">{v}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>

                                        <div className="pt-3 border-t border-slate-100">
                                            <div className="text-sm font-extrabold text-slate-900 mb-3 tracking-tight">
                                                {p.variants && p.variants.length > 0 ? (
                                                    <span className="text-xs font-bold text-slate-700">
                                                        Mulai <strong className="text-slate-900">{formatRupiah(Math.min(...p.variants.map(v => v.price)))}</strong>
                                                    </span>
                                                ) : (
                                                    formatRupiah(p.price)
                                                )}
                                            </div>
                                            <div className="grid grid-cols-1 text-center text-xs">
                                                <Link href={`/product/${p.slug}`} className="bg-slate-900 hover:bg-sky-600 text-white font-semibold py-2.5 rounded-full transition block">Lihat Detail Produk</Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </main>
                </div>
            </div>

            {/* Bagian FAQ & Bantuan */}
            <section id="faq" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 w-full font-sans">
                <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm">
                    <div className="flex items-center gap-3 mb-6 pb-3 border-b border-slate-100">
                        <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold">
                            <HelpCircle className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="text-lg font-heading font-extrabold text-slate-900 uppercase tracking-tight">
                                Tanya Jawab & Panduan Topologi (FAQ)
                            </h2>
                            <p className="text-xs text-slate-500">Informasi teknis seputar pengiriman, garansi, dan spesifikasi</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed">
                        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                            <h3 className="font-heading font-bold text-slate-900 text-sm">Apakah semua unit HTB & Router bergaransi?</h3>
                            <p className="text-slate-600">Ya, seluruh perangkat optik dan routerboard memiliki garansi tukar unit baru 7 hari jika terdapat cacat pabrik atau redaman laser tidak sesuai standar.</p>
                        </div>
                        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                            <h3 className="font-heading font-bold text-slate-900 text-sm">Bagaimana prosedur pengiriman kabel rollan drum?</h3>
                            <p className="text-slate-600">Untuk kabel dropcore 1000M/2000M rollan drum, kami menggunakan armada kargo (JNE Trucking/Sentral Cargo) dengan packing kayu/bubble tebal agar drum tidak pecah.</p>
                        </div>
                        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                            <h3 className="font-heading font-bold text-slate-900 text-sm">Bisa minta faktur pajak dan nota toko resmi?</h3>
                            <p className="text-slate-600">Bisa. Cantumkan catatan pada saat checkout atau hubungi WhatsApp kami untuk pengiriman invoice berstempel resmi toko NetMarket.</p>
                        </div>
                        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                            <h3 className="font-heading font-bold text-slate-900 text-sm">Apakah melayani pembelian offline di Bandung?</h3>
                            <p className="text-slate-600">Bisa, gudang kami melayani pickup langsung di area Bandung (Kopo/Cibaduyut) dengan konfirmasi pesanan melalui admin CS terlebih dahulu.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <div className="w-full overflow-hidden leading-none z-20 relative -mb-1 pointer-events-none">
                <svg className="block w-[200%] h-16 sm:h-24 text-[#0A1128] animate-wave" viewBox="0 0 2880 120" preserveAspectRatio="none">
                    <path d="M0,30 C360,90 720,120 1080,60 C1440,0 1800,0 2160,50 C2520,100 2700,80 2880,40 L2880,120 L0,120 Z" fill="currentColor" />
                </svg>
            </div>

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
                        <div className="inline-block bg-sky-600 text-white px-3 py-1 rounded-full font-bold text-xs shadow-sm">
                            WA: 0812-3456-7890
                        </div>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 border-t border-slate-800 text-center text-slate-500 text-[11px]">
                    © 2026 NetMarket Hardware Network.
                </div>
            </footer>
        </div>
    );
}