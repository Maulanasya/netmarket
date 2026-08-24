<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // 1. Role Admin/Customer & Phone pada tabel users (Cek jika belum ada)
        Schema::table('users', function (Blueprint $table) {
            if (!Schema::hasColumn('users', 'role')) {
                $table->string('role')->default('customer');
            }
            if (!Schema::hasColumn('users', 'phone')) {
                $table->string('phone')->nullable();
            }
        });

        // 2. Kategori Produk
        if (!Schema::hasTable('categories')) {
            Schema::create('categories', function (Blueprint $table) {
                $table->id();
                $table->string('name');
                $table->string('slug')->unique();
                $table->string('image_url')->nullable();
                $table->timestamps();
            });
        }

        // 3. Data Produk
        if (!Schema::hasTable('products')) {
            Schema::create('products', function (Blueprint $table) {
                $table->id();
                $table->foreignId('category_id')->constrained()->cascadeOnDelete();
                $table->string('title');
                $table->string('slug')->unique();
                $table->text('description')->nullable();
                $table->json('specs')->nullable();
                $table->decimal('price', 15, 2);
                $table->decimal('original_price', 15, 2)->nullable();
                $table->integer('discount_percent')->default(0);
                $table->integer('stock')->default(0);
                $table->string('image_url')->nullable();
                $table->decimal('rating', 3, 2)->default(5.00);
                $table->integer('reviews_count')->default(0);
                $table->boolean('is_featured')->default(false);
                $table->boolean('is_flash_sale')->default(false);
                $table->timestamps();
            });
        }

        // 4. Alamat Customer
        if (!Schema::hasTable('user_addresses')) {
            Schema::create('user_addresses', function (Blueprint $table) {
                $table->id();
                $table->foreignId('user_id')->constrained()->cascadeOnDelete();
                $table->string('recipient_name');
                $table->string('phone');
                $table->text('full_address');
                $table->string('city');
                $table->string('postal_code');
                $table->boolean('is_default')->default(false);
                $table->timestamps();
            });
        }

        // 5. Pesanan
        if (!Schema::hasTable('orders')) {
            Schema::create('orders', function (Blueprint $table) {
                $table->id();
                $table->string('order_number')->unique();
                $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
                $table->string('customer_name');
                $table->string('customer_phone');
                $table->string('customer_email');
                $table->text('shipping_address');
                $table->string('shipping_courier');
                $table->string('payment_method');
                $table->string('payment_status')->default('pending');
                $table->string('order_status')->default('new');
                $table->decimal('subtotal', 15, 2);
                $table->decimal('shipping_cost', 15, 2)->default(0);
                $table->decimal('total_amount', 15, 2);
                $table->timestamps();
            });
        }

        // 6. Detail Item Pesanan
        if (!Schema::hasTable('order_items')) {
            Schema::create('order_items', function (Blueprint $table) {
                $table->id();
                $table->foreignId('order_id')->constrained()->cascadeOnDelete();
                $table->foreignId('product_id')->nullable()->constrained()->nullOnDelete();
                $table->string('product_title');
                $table->decimal('price', 15, 2);
                $table->integer('quantity');
                $table->decimal('subtotal', 15, 2);
                $table->timestamps();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('order_items');
        Schema::dropIfExists('orders');
        Schema::dropIfExists('user_addresses');
        Schema::dropIfExists('products');
        Schema::dropIfExists('categories');
        Schema::table('users', function (Blueprint $table) {
            if (Schema::hasColumn('users', 'role')) {
                $table->dropColumn('role');
            }
            if (Schema::hasColumn('users', 'phone')) {
                $table->dropColumn('phone');
            }
        });
    }
};