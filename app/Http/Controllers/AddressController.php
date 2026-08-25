<?php

namespace App\Http\Controllers;

use App\Models\UserAddress;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;


class AddressController extends Controller
{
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

        $isFirst = UserAddress::where('user_id', $userId)->count() === 0;
        $isDefault = $request->boolean('is_default') || $isFirst;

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

        if ($request->boolean('is_default')) {
            UserAddress::where('user_id', Auth::id())->update(['is_default' => false]);
        }

        $address->update($validated);

        return redirect()->back()->with('success', 'Alamat berhasil diperbarui.');
    }

    public function setDefault($id)
    {
        UserAddress::where('user_id', Auth::id())->update(['is_default' => false]);
        UserAddress::where('user_id', Auth::id())->where('id', $id)->update(['is_default' => true]);

        return redirect()->back()->with('success', 'Alamat utama berhasil diubah.');
    }

    public function destroy($id)
    {
        UserAddress::where('user_id', Auth::id())->where('id', $id)->delete();
        return redirect()->back()->with('success', 'Alamat berhasil dihapus.');
    }


public function create()
{
    return Inertia::render('Profile/AddressForm');
}

public function edit($id)
{
    $address = UserAddress::where('user_id', Auth::id())->findOrFail($id);

    return Inertia::render('Profile/AddressForm', [
        'address' => $address
    ]);
}
}