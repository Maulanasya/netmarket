<?php

namespace App\Http\Controllers;

use App\Models\UserAddress;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class AddressController extends Controller
{
    /**
     * Menyimpan data alamat pengiriman baru milik pengguna.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'recipient_name' => 'required|string|max:255',
            'phone' => 'required|string|max:20',
            'full_address' => 'required|string',
            'city' => 'required|string|max:100',
            'postal_code' => 'required|string|max:10',
            'is_default' => 'nullable|boolean',
        ]);

        $userId = Auth::id();

        // Jadikan alamat utama secara otomatis jika ini adalah alamat pertama pengguna
        $isFirst = UserAddress::where('user_id', $userId)->count() === 0;
        $isDefault = $request->boolean('is_default') || $isFirst;

        // Nonaktifkan status utama pada alamat lain jika alamat baru diset sebagai utama
        if ($isDefault) {
            UserAddress::where('user_id', $userId)->update(['is_default' => false]);
        }

        UserAddress::create([
            'user_id' => $userId,
            'recipient_name' => $validated['recipient_name'],
            'phone' => $validated['phone'],
            'full_address' => $validated['full_address'],
            'city' => $validated['city'],
            'postal_code' => $validated['postal_code'],
            'is_default' => $isDefault,
        ]);

        return redirect()->back()->with('success', 'Alamat berhasil ditambahkan.');
    }

    /**
     * Memperbarui data alamat pengiriman yang sudah ada.
     */
    public function update(Request $request, $id)
    {
        $address = UserAddress::where('user_id', Auth::id())->findOrFail($id);

        $validated = $request->validate([
            'recipient_name' => 'required|string|max:255',
            'phone' => 'required|string|max:20',
            'full_address' => 'required|string',
            'city' => 'required|string|max:100',
            'postal_code' => 'required|string|max:10',
            'is_default' => 'nullable|boolean',
        ]);

        // Jika alamat ini diatur sebagai utama, nonaktifkan status utama alamat lainnya
        if ($request->boolean('is_default')) {
            UserAddress::where('user_id', Auth::id())->update(['is_default' => false]);
        }

        $address->update($validated);

        return redirect()->back()->with('success', 'Alamat berhasil diperbarui.');
    }

    /**
     * Mengatur alamat tertentu sebagai alamat utama pengiriman.
     */
    public function setDefault($id)
    {
        UserAddress::where('user_id', Auth::id())->update(['is_default' => false]);
        UserAddress::where('user_id', Auth::id())->where('id', $id)->update(['is_default' => true]);

        return redirect()->back()->with('success', 'Alamat utama berhasil diubah.');
    }

    /**
     * Menghapus alamat dari buku alamat pengguna.
     */
    public function destroy($id)
    {
        UserAddress::where('user_id', Auth::id())->where('id', $id)->delete();
        return redirect()->back()->with('success', 'Alamat berhasil dihapus.');
    }

    /**
     * Menampilkan form untuk menambah alamat baru.
     */
    public function create()
    {
        return Inertia::render('Profile/AddressForm');
    }

    /**
     * Menampilkan form untuk mengedit alamat yang sudah ada.
     */
    public function edit($id)
    {
        $address = UserAddress::where('user_id', Auth::id())->findOrFail($id);

        return Inertia::render('Profile/AddressForm', [
            'address' => $address
        ]);
    }
}