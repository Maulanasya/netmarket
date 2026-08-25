import React from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { User, MapPin, Plus, Trash2, Edit2, CheckCircle2, Shield, ArrowLeft, Mail, Phone, Sparkles } from 'lucide-react';
import StorefrontLayout from '@/Layouts/StorefrontLayout';

export default function Edit({ auth, mustVerifyEmail, status, addresses = [] }) {
    const { data: profileData, setData: setProfileData, patch, processing: profileProcessing, errors: profileErrors, recentlySuccessful } = useForm({
        name: auth.user.name,
        email: auth.user.email,
        phone: auth.user.phone || '',
    });

    const handleProfileSubmit = (e) => {
        e.preventDefault();
        patch('/profile');
    };

    const setDefaultAddress = (id) => {
        router.patch(`/addresses/${id}/default`);
    };

    const deleteAddress = (id) => {
        if (confirm('Yakin ingin menghapus alamat ini?')) {
            router.delete(`/addresses/${id}`);
        }
    };

    return (
        <StorefrontLayout auth={auth} title="Pengaturan Profil & Buku Alamat" showCartButton={false}>
            <div className="max-w-5xl mx-auto space-y-8 font-sans">
                <div className="mb-6">
                    <Link 
                        href="/" 
                        className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 font-heading font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-full border border-slate-200 shadow-xs transition duration-300 group"
                    >
                        <ArrowLeft className="w-4 h-4 text-sky-600 transition-transform group-hover:-translate-x-1" /> 
                        <span>Kembali ke Beranda</span>
                    </Link>
                </div>

                <div>
                    <h1 className="text-xl sm:text-2xl font-heading font-black text-slate-900 uppercase tracking-tight">
                        Pengaturan Akun & Buku Alamat
                    </h1>
                    <p className="text-xs text-slate-500 mt-0.5">Kelola informasi profil pribadi dan lokasi pengiriman perangkat jaringan Anda.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <div className="lg:col-span-5">
                        <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
                            <div className="flex items-center gap-3.5 pb-4 border-b border-slate-100">
                                <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold">
                                    <User className="w-6 h-6" />
                                </div>
                                <div>
                                    <div className="font-heading font-bold text-sm text-slate-900">{auth.user.name}</div>
                                    <div className="inline-flex items-center gap-1 text-[10px] font-bold text-sky-600 bg-sky-50 px-2.5 py-0.5 rounded-full mt-0.5">
                                        <Shield className="w-3 h-3" /> ROLE: {auth.user.role.toUpperCase()}
                                    </div>
                                </div>
                            </div>

                            <form onSubmit={handleProfileSubmit} className="space-y-4 text-xs">
                                <div>
                                    <label className="font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                                        <User className="w-3.5 h-3.5 text-slate-400" />
                                        <span>Nama Lengkap</span>
                                    </label>
                                    <input 
                                        type="text" 
                                        value={profileData.name} 
                                        onChange={e => setProfileData('name', e.target.value)} 
                                        className="w-full rounded-2xl border-slate-200 px-4 py-3 text-xs focus:border-sky-500 focus:ring-sky-500 font-medium"
                                    />
                                    {profileErrors.name && <div className="text-rose-500 mt-1 font-semibold">{profileErrors.name}</div>}
                                </div>

                                <div>
                                    <label className="font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                                        <Mail className="w-3.5 h-3.5 text-slate-400" />
                                        <span>Alamat Email</span>
                                    </label>
                                    <input 
                                        type="email" 
                                        value={profileData.email} 
                                        onChange={e => setProfileData('email', e.target.value)} 
                                        className="w-full rounded-2xl border-slate-200 px-4 py-3 text-xs focus:border-sky-500 focus:ring-sky-500 font-medium"
                                    />
                                    {profileErrors.email && <div className="text-rose-500 mt-1 font-semibold">{profileErrors.email}</div>}
                                </div>

                                <div>
                                    <label className="font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                                        <Phone className="w-3.5 h-3.5 text-slate-400" />
                                        <span>No. WhatsApp</span>
                                    </label>
                                    <input 
                                        type="text" 
                                        value={profileData.phone} 
                                        onChange={e => setProfileData('phone', e.target.value)} 
                                        className="w-full rounded-2xl border-slate-200 px-4 py-3 text-xs focus:border-sky-500 focus:ring-sky-500 font-medium"
                                    />
                                    {profileErrors.phone && <div className="text-rose-500 mt-1 font-semibold">{profileErrors.phone}</div>}
                                </div>

                                <div className="pt-2 flex items-center gap-3">
                                    <button 
                                        type="submit" 
                                        disabled={profileProcessing}
                                        className="flex-1 bg-sky-600 hover:bg-sky-500 text-white font-bold py-3 rounded-full uppercase tracking-wider text-xs shadow-md shadow-sky-600/30 transition cursor-pointer"
                                    >
                                        Simpan Perubahan
                                    </button>
                                    {recentlySuccessful && (
                                        <span className="text-emerald-600 font-bold inline-flex items-center gap-1 text-[11px]">
                                            <CheckCircle2 className="w-4 h-4" /> Tersimpan!
                                        </span>
                                    )}
                                </div>
                            </form>
                        </div>
                    </div>

                    <div className="lg:col-span-7">
                        <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
                            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                                <div className="flex items-center gap-2.5">
                                    <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold">
                                        <MapPin className="w-5 h-5" />
                                    </div>
                                    <h3 className="font-heading font-bold text-sm uppercase text-slate-900">Buku Alamat Pengiriman</h3>
                                </div>
                                <Link 
                                    href="/addresses/create"
                                    className="bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold px-4 py-2 rounded-full uppercase tracking-wider transition shadow-sm flex items-center gap-1.5 cursor-pointer"
                                >
                                    <Plus className="w-3.5 h-3.5" /> Tambah Alamat
                                </Link>
                            </div>

                            {addresses.length === 0 ? (
                                <div className="border-2 border-dashed border-slate-200 rounded-3xl p-8 text-center space-y-2">
                                    <MapPin className="w-8 h-8 text-slate-300 mx-auto" />
                                    <div className="text-xs font-bold text-slate-700">Belum ada alamat tersimpan</div>
                                    <p className="text-[11px] text-slate-400">Tambahkan alamat lokasi pasang atau kantor Anda agar mudah saat checkout.</p>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {addresses.map(addr => (
                                        <div key={addr.id} className={`p-4 sm:p-5 rounded-2xl border transition ${addr.is_default ? 'border-sky-500 bg-sky-50/40' : 'border-slate-200 bg-slate-50/50'}`}>
                                            <div className="flex items-start justify-between gap-3 mb-2">
                                                <div>
                                                    <span className="font-heading font-bold text-xs text-slate-900 uppercase flex items-center gap-1.5">
                                                        <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                                                        <span>Alamat Utama / Pengiriman</span>
                                                    </span>
                                                    {addr.is_default && (
                                                        <span className="ml-2 text-[10px] bg-sky-600 text-white font-bold px-2 py-0.5 rounded-full uppercase">Utama</span>
                                                    )}
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    {!addr.is_default && (
                                                        <button onClick={() => setDefaultAddress(addr.id)} className="text-[10px] text-sky-600 hover:underline font-bold cursor-pointer">
                                                            Atur Utama
                                                        </button>
                                                    )}
                                                    <Link href={`/addresses/${addr.id}/edit`} className="text-sky-600 hover:text-sky-800 p-1 cursor-pointer" title="Edit Alamat">
                                                        <Edit2 className="w-3.5 h-3.5" />
                                                    </Link>
                                                    <button onClick={() => deleteAddress(addr.id)} className="text-rose-500 hover:text-rose-700 p-1 cursor-pointer" title="Hapus Alamat">
                                                        <Trash2 className="w-3.5 h-3.5" />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="text-xs text-slate-700 font-medium mb-1">{addr.recipient_name} ({addr.phone})</div>
                                            <div className="text-xs text-slate-500 leading-relaxed">{addr.full_address}</div>
                                            {addr.city && <div className="text-[11px] text-slate-400 mt-1">Kota/Kab: {addr.city} {addr.postal_code && `(Kode Pos: ${addr.postal_code})`}</div>}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </StorefrontLayout>
    );
}