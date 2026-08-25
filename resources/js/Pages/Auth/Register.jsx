import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { Wifi, Mail, Lock, User, Phone, UserPlus, ArrowLeft } from 'lucide-react';
import StorefrontLayout from '@/Layouts/StorefrontLayout';

export default function Register({ auth }) {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        phone: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/register');
    };

    return (
        <StorefrontLayout auth={auth} title="Daftar Akun" showCartButton={false}>
            <div className="max-w-md mx-auto py-8 w-full font-sans">
                <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
                    <div className="text-center space-y-2">
                        <div className="w-12 h-12 rounded-2xl bg-sky-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-sky-500/30">
                            <Wifi className="w-6 h-6 stroke-[2.5]" />
                        </div>
                        <h1 className="text-lg font-heading font-black text-slate-900 uppercase tracking-tight">
                            Pendaftaran Akun Baru
                        </h1>
                        <p className="text-xs text-slate-500">
                            Sudah punya akun? <Link href="/login" className="text-sky-600 font-bold hover:underline">Masuk di sini</Link>
                        </p>
                    </div>

                    <form onSubmit={submit} className="space-y-4 text-xs">
                        <div>
                            <label className="font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                                <User className="w-3.5 h-3.5 text-slate-400" />
                                <span>Nama Lengkap</span>
                            </label>
                            <div className="relative">
                                <input 
                                    type="text" 
                                    value={data.name} 
                                    onChange={e => setData('name', e.target.value)} 
                                    placeholder="Masukkan nama lengkap"
                                    className="w-full rounded-2xl border-slate-200 pl-4 pr-10 py-3 text-xs focus:border-sky-500 focus:ring-sky-500 font-medium"
                                    required
                                />
                                <User className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                            </div>
                            {errors.name && <div className="text-rose-500 mt-1 font-semibold">{errors.name}</div>}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                                    <span>Email</span>
                                </label>
                                <div className="relative">
                                    <input 
                                        type="email" 
                                        value={data.email} 
                                        onChange={e => setData('email', e.target.value)} 
                                        placeholder="nama@email.com"
                                        className="w-full rounded-2xl border-slate-200 pl-4 pr-10 py-3 text-xs focus:border-sky-500 focus:ring-sky-500 font-medium"
                                        required
                                    />
                                    <Mail className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                                </div>
                                {errors.email && <div className="text-rose-500 mt-1 font-semibold">{errors.email}</div>}
                            </div>
                            <div>
                                <label className="font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                                    <span>No. WhatsApp</span>
                                </label>
                                <div className="relative">
                                    <input 
                                        type="text" 
                                        maxLength="12"
                                        value={data.phone} 
                                        onChange={e => setData('phone', e.target.value)} 
                                        placeholder="081234567890"
                                        className="w-full rounded-2xl border-slate-200 pl-4 pr-10 py-3 text-xs focus:border-sky-500 focus:ring-sky-500 font-medium"
                                        required
                                    />
                                    <Phone className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                                </div>
                                {errors.phone && <div className="text-rose-500 mt-1 font-semibold">{errors.phone}</div>}
                            </div>
                        </div>

                        <div>
                            <label className="font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                                <Lock className="w-3.5 h-3.5 text-slate-400" />
                                <span>Kata Sandi</span>
                            </label>
                            <div className="relative">
                                <input 
                                    type="password" 
                                    value={data.password} 
                                    onChange={e => setData('password', e.target.value)} 
                                    placeholder="••••••••"
                                    className="w-full rounded-2xl border-slate-200 pl-4 pr-10 py-3 text-xs focus:border-sky-500 focus:ring-sky-500 font-medium"
                                    required
                                />
                                <Lock className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                            </div>
                            {errors.password && <div className="text-rose-500 mt-1 font-semibold">{errors.password}</div>}
                        </div>

                        <div>
                            <label className="font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                                <Lock className="w-3.5 h-3.5 text-slate-400" />
                                <span>Ulangi Kata Sandi</span>
                            </label>
                            <div className="relative">
                                <input 
                                    type="password" 
                                    value={data.password_confirmation} 
                                    onChange={e => setData('password_confirmation', e.target.value)} 
                                    placeholder="••••••••"
                                    className="w-full rounded-2xl border-slate-200 pl-4 pr-10 py-3 text-xs focus:border-sky-500 focus:ring-sky-500 font-medium"
                                    required
                                />
                                <Lock className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                            </div>
                        </div>

                        <div className="pt-2">
                            <button 
                                type="submit" 
                                disabled={processing}
                                className="w-full bg-sky-600 hover:bg-sky-500 text-white font-bold py-3.5 rounded-full uppercase tracking-wider text-xs shadow-lg shadow-sky-600/30 flex items-center justify-center gap-2 transition cursor-pointer"
                            >
                                <UserPlus className="w-4 h-4" /> Daftar Sekarang
                            </button>
                        </div>
                    </form>

                    <div className="pt-4 border-t border-slate-100 text-center">
                        <Link href="/" className="text-xs text-slate-500 hover:text-slate-900 font-semibold inline-flex items-center gap-1 transition">
                            <ArrowLeft className="w-3.5 h-3.5" /> Kembali ke Katalog
                        </Link>
                    </div>
                </div>
            </div>
        </StorefrontLayout>
    );
}