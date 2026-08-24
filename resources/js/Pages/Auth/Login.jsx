import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { Wifi, Mail, Lock, LogIn, ArrowLeft } from 'lucide-react';
import StorefrontLayout from '@/Layouts/StorefrontLayout';

export default function Login({ auth }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post('/login');
    };

    return (
        <StorefrontLayout auth={auth} title="Masuk Akun" showCartButton={false}>
            <div className="max-w-md mx-auto py-8 w-full font-sans">
                <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
                    <div className="text-center space-y-2">
                        <div className="w-12 h-12 rounded-2xl bg-sky-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-sky-500/30">
                            <Wifi className="w-6 h-6 stroke-[2.5]" />
                        </div>
                        <h1 className="text-lg font-heading font-black text-slate-900 uppercase tracking-tight">
                            Masuk ke Akun Anda
                        </h1>
                        <p className="text-xs text-slate-500">
                            Belum punya akun? <Link href="/register" className="text-sky-600 font-bold hover:underline">Daftar akun baru</Link>
                        </p>
                    </div>

                    <form onSubmit={submit} className="space-y-4 text-xs">
                        <div>
                            <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Email</label>
                            <div className="relative">
                                <input 
                                    type="email" 
                                    value={data.email} 
                                    onChange={e => setData('email', e.target.value)} 
                                    placeholder="nama@email.com"
                                    className="w-full rounded-2xl border-slate-200 pl-4 pr-10 py-3 text-xs focus:border-sky-500 focus:ring-sky-500 font-medium"
                                />
                                <Mail className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                            </div>
                            {errors.email && <div className="text-rose-500 mt-1 font-semibold">{errors.email}</div>}
                        </div>

                        <div>
                            <div className="flex justify-between items-center mb-1">
                                <label className="font-bold text-slate-700 uppercase tracking-wider">Kata Sandi</label>
                                <Link href="/password/reset" className="text-[11px] text-sky-600 hover:underline font-semibold">Lupa sandi?</Link>
                            </div>
                            <div className="relative">
                                <input 
                                    type="password" 
                                    value={data.password} 
                                    onChange={e => setData('password', e.target.value)} 
                                    placeholder="••••••••"
                                    className="w-full rounded-2xl border-slate-200 pl-4 pr-10 py-3 text-xs focus:border-sky-500 focus:ring-sky-500 font-medium"
                                />
                                <Lock className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                            </div>
                            {errors.password && <div className="text-rose-500 mt-1 font-semibold">{errors.password}</div>}
                        </div>

                        <div className="flex items-center gap-2 pt-1">
                            <input 
                                type="checkbox" 
                                id="remember"
                                checked={data.remember} 
                                onChange={e => setData('remember', e.target.checked)}
                                className="rounded border-slate-300 text-sky-600 focus:ring-sky-500 w-4 h-4"
                            />
                            <label htmlFor="remember" className="text-slate-600 font-medium cursor-pointer">Ingat sesi saya</label>
                        </div>

                        <div className="pt-2">
                            <button 
                                type="submit" 
                                disabled={processing}
                                className="w-full bg-sky-600 hover:bg-sky-500 text-white font-bold py-3.5 rounded-full uppercase tracking-wider text-xs shadow-lg shadow-sky-600/30 flex items-center justify-center gap-2 transition cursor-pointer"
                            >
                                <LogIn className="w-4 h-4" /> Masuk Sekarang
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