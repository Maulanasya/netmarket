<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Product extends Model
{
    protected $guarded = ['id'];

    protected $casts = [
        'specs' => 'array',
        'is_featured' => 'boolean',
        'is_flash_sale' => 'boolean',
    ];

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    public function variants(): HasMany
    {
        return $this->hasMany(ProductVariant::class);
    }

    // --- TAMBAHKAN RELASI REVIEWS DI SINI ---
    public function reviews(): HasMany
    {
        return $this->hasMany(ProductReview::class);
    }
}