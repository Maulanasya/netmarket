import React, { useState, useEffect } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { MapPin, ArrowLeft, CheckCircle2, User, Phone, Home, Hash, FileText } from 'lucide-react';
import StorefrontLayout from '@/Layouts/StorefrontLayout';

export default function AddressForm({ auth, address = null }) {
    const isEditing = Boolean(address);

    const [provinces, setProvinces] = useState([]);
    const [regencies, setRegencies] = useState([]);
    const [districts, setDistricts] = useState([]);
    const [villages, setVillages] = useState([]);

    const { data, setData, post, put, processing, errors } = useForm({
        recipient_name: address ? address.recipient_name : auth.user.name,
        phone: address ? address.phone : (auth.user.whatsapp || ''),
        province: '',
        regency: address ? address.city : '',
        district: '',
        village: '',
        city: address ? address.city : '',
        full_address: address ? address.full_address : '',
        postal_code: address ? address.postal_code : '',
        detail_address: '',
    });

    useEffect(() => {
        fetch('https://www.emsifa.com/api-wilayah-indonesia/api/provinces.json')
            .then(res => res.json())
            .then(async (provData) => {
                setProvinces(provData);

                if (isEditing && address.full_address) {
                    let detailOnly = address.full_address;
                    let provName = '';
                    let kecName = '';
                    let kelName = '';

                    const parts = address.full_address.split(', ');
                    parts.forEach(part => {
                        if (part.startsWith('Prov.')) provName = part.replace('Prov. ', '').trim();
                        if (part.startsWith('Kec.')) kecName = part.replace('Kec. ', '').trim();
                        if (part.startsWith('Kel.')) kelName = part.replace('Kel. ', '').trim();
                    });
                    detailOnly = parts[0];

                    setData(prev => ({
                        ...prev,
                        province: provName,
                        district: kecName,
                        village: kelName,
                        detail_address: detailOnly
                    }));

                    const matchedProv = provData.find(p => p.name.toLowerCase() === provName.toLowerCase());
                    if (matchedProv) {
                        const regRes = await fetch(`https://www.emsifa.com/api-wilayah-indonesia/api/regencies/${matchedProv.id}.json`);
                        const regData = await regRes.json();
                        setRegencies(regData);

                        const matchedReg = regData.find(r => r.name.toLowerCase() === (address.city || '').toLowerCase());
                        if (matchedReg) {
                            const distRes = await fetch(`https://www.emsifa.com/api-wilayah-indonesia/api/districts/${matchedReg.id}.json`);
                            const distData = await distRes.json();
                            setDistricts(distData);

                            const matchedDist = distData.find(d => d.name.toLowerCase() === kecName.toLowerCase());
                            if (matchedDist) {
                                const villRes = await fetch(`https://www.emsifa.com/api-wilayah-indonesia/api/villages/${matchedDist.id}.json`);
                                const villData = await villRes.json();
                                setVillages(villData);
                            }
                        }
                    }
                }
            });
    }, []);

    const handleProvinceChange = (e) => {
        const provId = e.target.value;
        const selectedOption = e.target.selectedOptions[0];
        const provName = selectedOption ? selectedOption.text : '';

        setData(data => ({ ...data, province: provName, regency: '', district: '', village: '', city: '' }));
        setRegencies([]);
        setDistricts([]);
        setVillages([]);

        if (provId) {
            fetch(`https://www.emsifa.com/api-wilayah-indonesia/api/regencies/${provId}.json`)
                .then(res => res.json())
                .then(data => setRegencies(data));
        }
    };

    const handleRegencyChange = (e) => {
        const regId = e.target.value;
        const selectedOption = e.target.selectedOptions[0];
        const regName = selectedOption ? selectedOption.text : '';

        setData(data => ({ ...data, regency: regName, city: regName, district: '', village: '' }));
        setDistricts([]);
        setVillages([]);

        if (regId) {
            fetch(`https://www.emsifa.com/api-wilayah-indonesia/api/districts/${regId}.json`)
                .then(res => res.json())
                .then(data => setDistricts(data));
        }
    };

    const handleDistrictChange = (e) => {
        const distId = e.target.value;
        const selectedOption = e.target.selectedOptions[0];
        const distName = selectedOption ? selectedOption.text : '';

        setData(data => ({ ...data, district: distName, village: '' }));
        setVillages([]);

        if (distId) {
            fetch(`https://www.emsifa.com/api-wilayah-indonesia/api/villages/${distId}.json`)
                .then(res => res.json())
                .then(data => setVillages(data));
        }
    };

    const handleVillageChange = (e) => {
        const selectedOption = e.target.selectedOptions[0];
        const villName = selectedOption ? selectedOption.text : '';
        setData(data => ({ ...data, village: villName }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const fullFormattedAddress = data.detail_address && data.village && data.district && data.province 
            ? `${data.detail_address}, Kel. ${data.village}, Kec. ${data.district}, Prov. ${data.province}`
            : data.detail_address;

        setData('full_address', fullFormattedAddress);
        setData('city', data.regency || data.city);

        if (isEditing) {
            put(`/addresses/${address.id}`, {
                preserveScroll: true,
                onSuccess: () => {
                    window.location.href = '/profile';
                }
            });
        } else {
            post('/addresses', {
                preserveScroll: true,
                onSuccess: () => {
                    window.location.href = '/profile';
                }
            });
        }
    };

    return (
        <StorefrontLayout auth={auth} title={isEditing ? 'Edit Alamat' : 'Tambah Alamat Baru'} showCartButton={false} showLogoutButton={false}>
            <div className="max-w-3xl mx-auto space-y-6 font-sans">
                <div>
                    <Link 
                        href="/profile" 
                        className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 font-heading font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-full border border-slate-200 shadow-xs transition duration-300 group mb-4"
                    >
                        <ArrowLeft className="w-4 h-4 text-sky-600 transition-transform group-hover:-translate-x-1" /> 
                        <span>Kembali ke Profil</span>
                    </Link>
                    <h1 className="text-xl sm:text-2xl font-heading font-black text-slate-900 uppercase tracking-tight">
                        {isEditing ? 'Edit Alamat Pengiriman' : 'Tambah Alamat Pengiriman Baru'}
                    </h1>
                    <p className="text-xs text-slate-500 mt-0.5">Pastikan detail penerima dan wilayah pengiriman sudah benar.</p>
                </div>

                <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-sm">
                    <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                                    <User className="w-3.5 h-3.5 text-slate-400" />
                                    <span>Nama Penerima</span>
                                </label>
                                <input 
                                    type="text" 
                                    value={data.recipient_name} 
                                    onChange={e => setData('recipient_name', e.target.value)} 
                                    className="w-full rounded-2xl border-slate-200 px-4 py-3 text-xs focus:border-sky-500 font-medium"
                                    required
                                />
                                {errors.recipient_name && <div className="text-rose-500 mt-1 font-semibold">{errors.recipient_name}</div>}
                            </div>
                            <div>
                                <label className="font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                                    <span>No. Telepon / WhatsApp</span>
                                </label>
                                <input 
                                    type="text" 
                                    value={data.phone} 
                                    onChange={e => setData('phone', e.target.value)} 
                                    className="w-full rounded-2xl border-slate-200 px-4 py-3 text-xs focus:border-sky-500 font-medium"
                                    required
                                />
                                {errors.phone && <div className="text-rose-500 mt-1 font-semibold">{errors.phone}</div>}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                                    <span>Provinsi</span>
                                </label>
                                <select 
                                    value={provinces.find(p => p.name.toLowerCase() === data.province.toLowerCase())?.id || ''}
                                    onChange={handleProvinceChange}
                                    className="w-full rounded-2xl border-slate-200 px-4 py-3 text-xs focus:border-sky-500 font-medium bg-white"
                                    required
                                >
                                    <option value="">Pilih Provinsi</option>
                                    {provinces.map(prov => (
                                        <option key={prov.id} value={prov.id}>{prov.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                                    <Home className="w-3.5 h-3.5 text-slate-400" />
                                    <span>Kabupaten / Kota</span>
                                </label>
                                <select 
                                    value={regencies.find(r => r.name.toLowerCase() === data.regency.toLowerCase())?.id || ''}
                                    onChange={handleRegencyChange}
                                    className="w-full rounded-2xl border-slate-200 px-4 py-3 text-xs focus:border-sky-500 font-medium bg-white"
                                    disabled={regencies.length === 0}
                                    required
                                >
                                    <option value="">Pilih Kabupaten / Kota</option>
                                    {regencies.map(reg => (
                                        <option key={reg.id} value={reg.id}>{reg.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                                    <span>Kecamatan</span>
                                </label>
                                <select 
                                    value={districts.find(d => d.name.toLowerCase() === data.district.toLowerCase())?.id || ''}
                                    onChange={handleDistrictChange}
                                    className="w-full rounded-2xl border-slate-200 px-4 py-3 text-xs focus:border-sky-500 font-medium bg-white"
                                    disabled={districts.length === 0}
                                    required
                                >
                                    <option value="">Pilih Kecamatan</option>
                                    {districts.map(dist => (
                                        <option key={dist.id} value={dist.id}>{dist.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                                    <span>Kelurahan / Desa</span>
                                </label>
                                <select 
                                    value={villages.find(v => v.name.toLowerCase() === data.village.toLowerCase())?.id || ''}
                                    onChange={handleVillageChange}
                                    className="w-full rounded-2xl border-slate-200 px-4 py-3 text-xs focus:border-sky-500 font-medium bg-white"
                                    disabled={villages.length === 0}
                                    required
                                >
                                    <option value="">Pilih Kelurahan / Desa</option>
                                    {villages.map(vill => (
                                        <option key={vill.id} value={vill.id}>{vill.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                                <Hash className="w-3.5 h-3.5 text-slate-400" />
                                <span>Kode Pos</span>
                            </label>
                            <input 
                                type="text" 
                                value={data.postal_code} 
                                onChange={e => setData('postal_code', e.target.value)} 
                                placeholder="Contoh: 40223"
                                className="w-full sm:w-1/2 rounded-2xl border-slate-200 px-4 py-3 text-xs focus:border-sky-500 font-medium"
                                required
                            />
                            {errors.postal_code && <div className="text-rose-500 mt-1 font-semibold">{errors.postal_code}</div>}
                        </div>

                        <div>
                            <label className="font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                                <FileText className="w-3.5 h-3.5 text-slate-400" />
                                <span>Detail Alamat (Nama Jalan, No. Rumah, Patokan)</span>
                            </label>
                            <textarea 
                                rows="3" 
                                value={data.detail_address} 
                                onChange={e => setData('detail_address', e.target.value)} 
                                placeholder="Contoh: Jl. Kopo No. 123, RT 02/RW 04"
                                className="w-full rounded-2xl border-slate-200 p-4 text-xs focus:border-sky-500 font-medium"
                                required
                            />
                            {errors.full_address && <div className="text-rose-500 mt-1 font-semibold">{errors.full_address}</div>}
                        </div>

                        <div className="pt-4 flex gap-3">
                            <Link href="/profile" className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-3.5 rounded-full font-bold text-center transition">Batal</Link>
                            <button 
                                type="submit" 
                                disabled={processing}
                                className="flex-1 bg-sky-600 hover:bg-sky-500 text-white font-bold py-3.5 rounded-full uppercase tracking-wider text-xs shadow-lg shadow-sky-600/30 transition cursor-pointer disabled:opacity-50"
                            >
                                {processing ? 'Menyimpan...' : (isEditing ? 'Perbarui Alamat' : 'Simpan Alamat')}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </StorefrontLayout>
    );
}