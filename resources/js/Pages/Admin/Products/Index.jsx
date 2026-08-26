import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { 
    LayoutDashboard, 
    Package, 
    ArrowLeft, 
    LogOut, 
    Plus, 
    Trash2, 
    Edit3, 
    X, 
    Wifi, 
    Search, 
    Menu, 
    Image, 
    Link as LinkIcon, 
    Upload, 
    Layers, 
    AlertTriangle,
    Sliders
} from 'lucide-react';

export default function Index({ products = [], categories = [] }) {
    const [showModal, setShowModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
    const [useUrl, setUseUrl] = useState(true);

    // State awal form produk
    const initialFormState = {
        category_id: categories[0]?.id || '',
        title: '',
        price: '',
        original_price: '',
        stock: 10,
        discount_percent: 0,
        image_url: '',
        image: null,
        description: '',
        variants: [],
        specs: {
            Port: '',
            Distance: '',
            Wavelength: '',
            Speed: ''
        }
    };

    const [form, setForm] = useState(initialFormState);

    // Cek apakah produk memiliki varian yang aktif
    const hasVariants = form.variants && form.variants.length > 0;

    // Format angka ke mata uang Rupiah
    const formatRupiah = (val) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val || 0);
    };

    // Membuka modal untuk menambah produk baru
    const openCreateModal = () => {
        setEditingProduct(null);
        setForm(initialFormState);
        setUseUrl(true);
        setShowModal(true);
    };

    // Membuka modal untuk mengubah produk yang sudah ada
    const openEditModal = (product) => {
        setEditingProduct(product);
        const isUrlImage = product.image_url && product.image_url.startsWith('http');
        setUseUrl(isUrlImage || !product.image_url);

        // Parsing specs jika bentuknya masih string JSON
        let productSpecs = { Port: '', Distance: '', Wavelength: '', Speed: '' };
        if (product.specs) {
            try {
                const parsed = typeof product.specs === 'string' ? JSON.parse(product.specs) : product.specs;
                productSpecs = {
                    Port: parsed.Port || parsed.PORT || parsed.port || '',
                    Distance: parsed.Distance || parsed.DISTANCE || parsed.distance || '',
                    Wavelength: parsed.Wavelength || parsed.WAVELENGTH || parsed.wavelength || '',
                    Speed: parsed.Speed || parsed.SPEED || parsed.speed || ''
                };
            } catch (e) {
                console.error("Gagal parsing specs:", e);
            }
        }

        setForm({
            category_id: product.category_id,
            title: product.title,
            price: product.price || '',
            original_price: product.original_price || '',
            stock: product.stock,
            discount_percent: product.discount_percent || 0,
            image_url: isUrlImage ? product.image_url : '',
            image: null,
            description: product.description || '',
            variants: product.variants || [],
            specs: productSpecs
        });
        setShowModal(true);
    };

    // Handler pengiriman form (Simpan / Tambah Produk)
    const handleSubmit = (e) => {
        e.preventDefault();
        
        const formData = new FormData();
        formData.append('category_id', form.category_id);
        formData.append('title', form.title);
        
        // Atur stok dan harga berdasarkan keberadaan varian
        if (!hasVariants) {
            formData.append('price', form.price);
            formData.append('stock', form.stock);
            formData.append('discount_percent', form.discount_percent || 0);
        } else {
            const totalVariantStock = form.variants.reduce((sum, v) => sum + Number(v.stock || 0), 0);
            formData.append('stock', totalVariantStock);
            formData.append('discount_percent', 0);
        }

        formData.append('original_price', form.original_price || '');
        formData.append('description', form.description || '');

        // Kirim spesifikasi teknis sebagai JSON string atau object
        formData.append('specs', JSON.stringify(form.specs));

        // Lampirkan data varian jika ada
        form.variants.forEach((v, index) => {
            formData.append(`variants[${index}][variant_name]`, v.variant_name);
            formData.append(`variants[${index}][price]`, v.price);
            formData.append(`variants[${index}][stock]`, v.stock);
        });

        if (useUrl) {
            formData.append('image_url', form.image_url || '');
        } else if (form.image) {
            formData.append('image', form.image);
        }

        if (editingProduct) {
            formData.append('_method', 'PUT');
            router.post(`/admin/products/${editingProduct.id}`, formData, {
                forceFormData: true,
                onSuccess: () => {
                    setShowModal(false);
                    setEditingProduct(null);
                }
            });
        } else {
            router.post('/admin/products', formData, {
                forceFormData: true,
                onSuccess: () => {
                    setShowModal(false);
                    setForm(initialFormState);
                }
            });
        }
    };

    // Handler penghapusan produk
    const handleDelete = (id) => {
        if (confirm('Hapus produk ini dari katalog NetMarket?')) {
            router.delete(`/admin/products/${id}`);
        }
    };

    // Filter daftar produk berdasarkan pencarian dan kategori
    const filteredProducts = (products || []).filter(p => {
        const matchesCategory = selectedCategory === 'all' || p.category_id === Number(selectedCategory);
        const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-800 flex flex-col md:flex-row selection:bg-sky-500 selection:text-white">
            <Head title="Kelola Produk - NetMarket Admin" />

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
                        <Link href="/admin/dashboard" className="flex items-center gap-3 text-slate-400 hover:text-white hover:bg-slate-800/80 px-4 py-3 rounded-2xl text-xs font-semibold transition">
                            <LayoutDashboard className="w-4 h-4" /> Dashboard
                        </Link>
                        <Link href="/admin/products" className="flex items-center gap-3 bg-sky-600 text-white px-4 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider shadow-md shadow-sky-600/20">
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

            {/* Konten Utama */}
            <main className="flex-1 p-4 sm:p-8 overflow-y-auto font-sans">
                <div className="max-w-7xl mx-auto">
                    
                    {/* Header Halaman & Tombol Tambah */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 sm:mb-8 pb-3 border-b-2 border-sky-600">
                        <div>
                            <h1 className="text-xl sm:text-2xl font-heading font-extrabold uppercase tracking-tight text-slate-900">
                                Kelola Katalog Produk
                            </h1>
                            <p className="text-xs text-slate-500 mt-0.5">Tambah & atur stok perangkat jaringan</p>
                        </div>
                        <button onClick={openCreateModal} className="bg-sky-600 hover:bg-sky-500 text-white font-bold px-5 py-2.5 rounded-full text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-sky-600/30 cursor-pointer">
                            <Plus className="w-4 h-4" /> Tambah Produk
                        </button>
                    </div>

                    {/* Notifikasi Stok Menipis */}
                    {products.some(p => p.stock <= 5) && (
                        <div className="bg-amber-50 border border-amber-200 text-amber-800 p-4 rounded-2xl mb-6 flex items-center justify-between text-xs font-semibold">
                            <div className="flex items-center gap-2">
                                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                                <span>Perhatian: Ada beberapa produk perangkat jaringan yang stoknya menipis (di bawah 5 unit). Segera lakukan restock!</span>
                            </div>
                        </div>
                    )}

                    {/* Filter Pencarian & Kategori */}
                    <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-sm mb-6 flex flex-col sm:flex-row gap-3 items-center justify-between">
                        <div className="relative w-full sm:w-80">
                            <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Cari nama perangkat..." className="w-full text-xs rounded-full border-slate-200 pl-4 pr-9 py-2 focus:border-sky-500 focus:ring-sky-500" />
                            <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
                        </div>
                        <div className="flex items-center gap-2 w-full sm:w-auto">
                            <span className="text-xs font-bold text-slate-500 whitespace-nowrap">Kategori:</span>
                            <select value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)} className="text-xs font-semibold rounded-full border-slate-200 py-1.5 px-3 focus:border-sky-500 bg-slate-50 w-full sm:w-auto">
                                <option value="all">Semua ({products.length})</option>
                                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                            </select>
                        </div>
                    </div>

                    {/* Tabel Katalog Produk */}
                    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-xs">
                                <thead className="bg-sky-50/70 border-b border-slate-200 text-slate-900 font-heading font-bold">
                                    <tr>
                                        <th className="p-4 uppercase">Perangkat</th>
                                        <th className="p-4 uppercase hidden sm:table-cell">Kategori</th>
                                        <th className="p-4 uppercase">Harga</th>
                                        <th className="p-4 uppercase">Stok</th>
                                        <th className="p-4 uppercase text-right">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {filteredProducts.map(p => (
                                        <tr key={p.id} className="hover:bg-slate-50">
                                            <td className="p-4 flex items-center gap-3">
                                                <img src={p.image_url} alt="" className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl object-cover border border-slate-200 shrink-0" />
                                                <div className="min-w-0">
                                                    <span className="font-heading font-bold text-slate-900 block truncate">{p.title}</span>
                                                    <span className="sm:hidden text-[10px] text-slate-400 block">{p.category?.name}</span>
                                                </div>
                                            </td>
                                            <td className="p-4 font-semibold text-slate-600 hidden sm:table-cell">{p.category?.name}</td>
                                            <td className="p-4 font-extrabold text-slate-900">
                                                {p.variants && p.variants.length > 0 ? (
                                                    <span className="text-sky-600 text-[11px]">Mulai {formatRupiah(Math.min(...p.variants.map(v => v.price)))}</span>
                                                ) : (
                                                    formatRupiah(p.price)
                                                )}
                                            </td>
                                            <td className="p-4 font-bold">
                                                {p.stock <= 5 ? (
                                                    <span className="inline-flex items-center gap-1.5 bg-rose-50 text-rose-600 border border-rose-200 px-3 py-1 rounded-full text-[11px]">
                                                        {p.stock} Unit (Menipis!)
                                                    </span>
                                                ) : (
                                                    <span className="text-sky-600">{p.stock} Unit</span>
                                                )}
                                            </td>
                                            <td className="p-4 text-right">
                                                <div className="flex items-center justify-end gap-1">
                                                    <button onClick={() => openEditModal(p)} className="p-2 text-slate-500 hover:text-sky-600 cursor-pointer" title="Ubah Produk"><Edit3 className="w-4 h-4" /></button>
                                                    <button onClick={() => handleDelete(p.id)} className="p-2 text-slate-400 hover:text-rose-600 cursor-pointer" title="Hapus Produk"><Trash2 className="w-4 h-4" /></button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </main>

            {/* Modal Tambah / Edit Produk */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs font-sans">
                    <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between pb-3 border-b mb-4">
                            <h2 className="text-sm font-heading font-bold uppercase text-slate-900">{editingProduct ? 'Edit Perangkat' : 'Tambah Perangkat'}</h2>
                            <button onClick={() => setShowModal(false)} className="cursor-pointer"><X className="w-5 h-5 text-slate-400" /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                            <div>
                                <label className="font-bold uppercase mb-1 text-slate-700 flex items-center gap-1.5">
                                    <span>Nama Perangkat</span>
                                </label>
                                <input required type="text" value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="w-full rounded-2xl border-slate-300 text-xs focus:border-sky-500 px-4 py-2.5 font-medium" />
                            </div>
                            
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="font-bold uppercase mb-1 text-slate-700 flex items-center gap-1.5">
                                        <span>Kategori</span>
                                    </label>
                                    <select value={form.category_id} onChange={e => setForm({...form, category_id: e.target.value})} className="w-full rounded-2xl border-slate-300 text-xs focus:border-sky-500 px-3 py-2.5 bg-white font-medium">
                                        {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="font-bold uppercase mb-1 text-slate-700 flex items-center gap-1.5">
                                        <span>Stok {hasVariants && <span className="text-[10px] text-sky-600 font-normal">(Auto Varian)</span>}</span>
                                    </label>
                                    <input 
                                        required={!hasVariants} 
                                        type="number" 
                                        disabled={hasVariants}
                                        value={hasVariants ? form.variants.reduce((sum, v) => sum + Number(v.stock || 0), 0) : form.stock} 
                                        onChange={e => setForm({...form, stock: e.target.value})} 
                                        className="w-full rounded-2xl border-slate-300 text-xs focus:border-sky-500 px-4 py-2.5 font-medium disabled:bg-slate-100 disabled:text-slate-500" 
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="font-bold uppercase mb-1 text-slate-700 flex items-center gap-1.5">
                                        <span>Harga (Rp) {hasVariants && <span className="text-[10px] text-sky-600 font-normal">(Disabled)</span>}</span>
                                    </label>
                                    <input 
                                        required={!hasVariants} 
                                        type="number" 
                                        disabled={hasVariants}
                                        placeholder={hasVariants ? "Mengikuti Varian" : ""}
                                        value={hasVariants ? '' : form.price} 
                                        onChange={e => setForm({...form, price: e.target.value})} 
                                        className="w-full rounded-2xl border-slate-300 text-xs focus:border-sky-500 px-4 py-2.5 font-medium disabled:bg-slate-100 disabled:text-slate-400" 
                                    />
                                </div>
                                <div>
                                    <label className="font-bold uppercase mb-1 text-slate-700 flex items-center gap-1.5">
                                        <span>Diskon (%)</span>
                                    </label>
                                    <input 
                                        type="number" 
                                        disabled={hasVariants}
                                        value={hasVariants ? 0 : form.discount_percent} 
                                        onChange={e => setForm({...form, discount_percent: e.target.value})} 
                                        className="w-full rounded-2xl border-slate-300 text-xs focus:border-sky-500 px-4 py-2.5 font-medium disabled:bg-slate-100 disabled:text-slate-400" 
                                    />
                                </div>
                            </div>

                            {/* Pilihan Input Foto */}
                            <div>
                                <div className="flex items-center justify-between pb-1.5 mb-2 border-b border-slate-100">
                                    <label className="font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                                        <Image className="w-3.5 h-3.5 text-sky-600" />
                                        <span>Foto Perangkat</span>
                                    </label>
                                    <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
                                        <button 
                                            type="button" 
                                            onClick={() => { setUseUrl(true); setForm({...form, image: null}); }}
                                            className={`px-3 py-1 rounded-lg font-bold transition cursor-pointer ${useUrl ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600'}`}
                                        >
                                            Pakai URL
                                        </button>
                                        <button 
                                            type="button" 
                                            onClick={() => { setUseUrl(false); setForm({...form, image_url: ''}); }}
                                            className={`px-3 py-1 rounded-lg font-bold transition cursor-pointer ${!useUrl ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600'}`}
                                        >
                                            Upload File
                                        </button>
                                    </div>
                                </div>

                                {useUrl ? (
                                    <div className="relative">
                                        <input 
                                            type="text" 
                                            value={form.image_url} 
                                            onChange={e => setForm({...form, image_url: e.target.value})} 
                                            placeholder="https://images.unsplash.com/..." 
                                            className="w-full rounded-2xl border-slate-300 pl-4 pr-10 py-2.5 text-xs focus:border-sky-500 font-medium"
                                        />
                                        <LinkIcon className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                                    </div>
                                ) : (
                                    <div>
                                        <div className="flex items-center justify-center w-full">
                                            <label className="flex flex-col items-center justify-center w-full h-24 border-2 border-slate-300 border-dashed rounded-2xl cursor-pointer bg-slate-50 hover:bg-slate-100 transition">
                                                <div className="flex flex-col items-center justify-center pt-3 pb-4">
                                                    <Upload className="w-4 h-4 mb-1 text-slate-400" />
                                                    <p className="mb-0.5 text-xs text-slate-600 font-bold">Klik untuk upload gambar produk</p>
                                                    <p className="text-[10px] text-slate-400">PNG, JPG, WEBP (Maks. 2MB)</p>
                                                </div>
                                                <input 
                                                    type="file" 
                                                    className="hidden" 
                                                    accept="image/*"
                                                    onChange={e => setForm({...form, image: e.target.files[0]})} 
                                                />
                                            </label>
                                        </div>
                                        {form.image && <p className="text-emerald-600 font-bold mt-1 text-[11px]">File terpilih: {form.image.name}</p>}
                                    </div>
                                )}
                            </div>

                            {/* Spesifikasi Teknis (Port, Distance, Wavelength, Speed) */}
                            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2.5">
                                <label className="font-bold uppercase text-slate-700 text-xs flex items-center gap-1.5">
                                    <Sliders className="w-3.5 h-3.5 text-sky-600" />
                                    <span>Spesifikasi Teknis</span>
                                </label>
                                <div className="grid grid-cols-2 gap-2.5">
                                    <div>
                                        <label className="font-semibold text-slate-600 text-[10px] block mb-1">PORT</label>
                                        <input 
                                            type="text" 
                                            placeholder="Cth: 4x SC + 2x RJ45" 
                                            value={form.specs?.Port || ''} 
                                            onChange={e => setForm({...form, specs: { ...form.specs, Port: e.target.value }})} 
                                            className="w-full rounded-xl border-slate-300 text-xs px-3 py-2 bg-white font-medium focus:border-sky-500" 
                                        />
                                    </div>
                                    <div>
                                        <label className="font-semibold text-slate-600 text-[10px] block mb-1">DISTANCE</label>
                                        <input 
                                            type="text" 
                                            placeholder="Cth: Up to 20KM" 
                                            value={form.specs?.Distance || ''} 
                                            onChange={e => setForm({...form, specs: { ...form.specs, Distance: e.target.value }})} 
                                            className="w-full rounded-xl border-slate-300 text-xs px-3 py-2 bg-white font-medium focus:border-sky-500" 
                                        />
                                    </div>
                                    <div>
                                        <label className="font-semibold text-slate-600 text-[10px] block mb-1">WAVELENGTH</label>
                                        <input 
                                            type="text" 
                                            placeholder="Cth: TX 1310 / RX 1550nm" 
                                            value={form.specs?.Wavelength || ''} 
                                            onChange={e => setForm({...form, specs: { ...form.specs, Wavelength: e.target.value }})} 
                                            className="w-full rounded-xl border-slate-300 text-xs px-3 py-2 bg-white font-medium focus:border-sky-500" 
                                        />
                                    </div>
                                    <div>
                                        <label className="font-semibold text-slate-600 text-[10px] block mb-1">SPEED</label>
                                        <input 
                                            type="text" 
                                            placeholder="Cth: 10/100/1000 Mbps" 
                                            value={form.specs?.Speed || ''} 
                                            onChange={e => setForm({...form, specs: { ...form.specs, Speed: e.target.value }})} 
                                            className="w-full rounded-xl border-slate-300 text-xs px-3 py-2 bg-white font-medium focus:border-sky-500" 
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Kelola Varian Produk */}
                            <div className="space-y-2 pt-2 border-t border-slate-100">
                                <div className="flex items-center justify-between">
                                    <label className="font-bold uppercase text-slate-700 text-xs flex items-center gap-1.5">
                                        <Layers className="w-3.5 h-3.5 text-sky-600" />
                                        <span>Varian Produk (Opsional)</span>
                                    </label>
                                    <button 
                                        type="button" 
                                        onClick={() => setForm({...form, variants: [...form.variants, { variant_name: '', price: '', stock: '' }]})}
                                        className="text-xs bg-sky-50 text-sky-600 hover:bg-sky-100 font-bold px-3 py-1 rounded-xl transition cursor-pointer flex items-center gap-1"
                                    >
                                        <Plus className="w-3.5 h-3.5" />
                                        <span>Tambah Varian</span>
                                    </button>
                                </div>

                                {form.variants.map((v, index) => (
                                    <div key={index} className="flex items-center gap-2 bg-slate-50 p-3 rounded-2xl border border-slate-200">
                                        <input 
                                            type="text" 
                                            placeholder="Nama (Cth: 1000M)" 
                                            value={v.variant_name} 
                                            onChange={e => {
                                                const newVariants = [...form.variants];
                                                newVariants[index].variant_name = e.target.value;
                                                setForm({...form, variants: newVariants});
                                            }}
                                            className="w-1/3 rounded-xl border-slate-300 text-xs px-3 py-2 bg-white font-medium"
                                        />
                                        <input 
                                            type="number" 
                                            placeholder="Harga (Rp)" 
                                            value={v.price} 
                                            onChange={e => {
                                                const newVariants = [...form.variants];
                                                newVariants[index].price = e.target.value;
                                                setForm({...form, variants: newVariants});
                                            }}
                                            className="w-1/3 rounded-xl border-slate-300 text-xs px-3 py-2 bg-white font-medium"
                                        />
                                        <input 
                                            type="number" 
                                            placeholder="Stok" 
                                            value={v.stock} 
                                            onChange={e => {
                                                const newVariants = [...form.variants];
                                                newVariants[index].stock = e.target.value;
                                                setForm({...form, variants: newVariants});
                                            }}
                                            className="w-1/4 rounded-xl border-slate-300 text-xs px-3 py-2 bg-white font-medium"
                                        />
                                        <button 
                                            type="button" 
                                            onClick={() => {
                                                const newVariants = form.variants.filter((_, i) => i !== index);
                                                setForm({...form, variants: newVariants});
                                            }}
                                            className="text-rose-500 hover:text-rose-700 p-1 cursor-pointer"
                                            title="Hapus Varian"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                ))}
                            </div>

                            <div>
                                <label className="font-bold uppercase mb-1 text-slate-700 flex items-center gap-1.5">
                                    <span>Deskripsi</span>
                                </label>
                                <textarea rows={3} value={form.description} onChange={e => setForm({...form, description: e.target.value})} className="w-full rounded-2xl border-slate-300 text-xs focus:border-sky-500 p-3 font-medium" />
                            </div>

                            <div className="flex justify-end gap-2 pt-3 border-t">
                                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 font-semibold text-slate-500 cursor-pointer">Batal</button>
                                <button type="submit" className="bg-sky-600 hover:bg-sky-500 text-white font-bold px-6 py-2.5 rounded-full uppercase cursor-pointer">{editingProduct ? 'Simpan' : 'Tambah'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}