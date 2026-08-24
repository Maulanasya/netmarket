<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Akun Admin & Customer
        User::create([
            'name' => 'Admin NetPro',
            'email' => 'admin@techpro.com',
            'password' => Hash::make('password123'),
            'role' => 'admin',
            'phone' => '081234567890',
        ]);

        User::create([
            'name' => 'Customer Demo',
            'email' => 'customer@techpro.com',
            'password' => Hash::make('password123'),
            'role' => 'customer',
            'phone' => '089876543210',
        ]);

        // 2. Kategori Spesialis Networking & Fiber Optic
        $catMedia = Category::create(['name' => 'HTB & Media Converter', 'slug' => 'htb-media-converter', 'image_url' => 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=400&q=80']);
        $catRouter = Category::create(['name' => 'Router & Access Point', 'slug' => 'router-access-point', 'image_url' => 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=400&q=80']);
        $catOnu = Category::create(['name' => 'OLT & Modem ONU XPON', 'slug' => 'olt-modem-onu', 'image_url' => 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=400&q=80']);
        $catSwitch = Category::create(['name' => 'Switch HUB & POE', 'slug' => 'switch-poe', 'image_url' => 'https://images.unsplash.com/photo-1520869562399-e772f142f422?auto=format&fit=crop&w=400&q=80']);
        $catTools = Category::create(['name' => 'Kabel FO & Splicer Tools', 'slug' => 'fo-tools-cables', 'image_url' => 'https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&w=400&q=80']);

        // 3. Produk Networking & FTTH
        Product::create([
            'category_id' => $catMedia->id,
            'title' => 'Netlink HTB-3100 AB Single Mode Fiber Media Converter 25KM (Sepasang A+B)',
            'slug' => 'netlink-htb-3100-ab-pair',
            'description' => 'Sepasang konverter fiber optik SC single core 10/100Mbps jarak transmisi hingga 25km. Sangat stabil untuk estafet jaringan RT/RW Net.',
            'specs' => [
                'Port' => '1x SC Fiber + 1x RJ45 LAN',
                'Distance' => 'Up to 25KM (Single Mode)',
                'Wavelength' => 'TX 1310nm / RX 1550nm',
                'Speed' => '10/100 Mbps Fast Ethernet'
            ],
            'price' => 85000,
            'original_price' => 110000,
            'discount_percent' => 22,
            'stock' => 120,
            'image_url' => 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80',
            'rating' => 4.9,
            'reviews_count' => 312,
            'is_featured' => true,
            'is_flash_sale' => true,
        ]);

        Product::create([
            'category_id' => $catMedia->id,
            'title' => 'HTB Gigabit 4 FO 2 LAN (4 SC Port + 2 RJ45 Gigabit 1000Mbps)',
            'slug' => 'htb-gigabit-4fo-2lan',
            'description' => 'Media converter multi-port Gigabit hemat switch. Dilengkapi 4 port SC fiber optik dan 2 port RJ45 Gigabit Ethernet.',
            'specs' => [
                'Port FO' => '4x SC Fiber (2A + 2B)',
                'Port LAN' => '2x RJ45 Gigabit 1000Mbps',
                'Board' => 'Double PCB Cooling Circuit',
                'Power' => '5V 2A DC Adaptor'
            ],
            'price' => 175000,
            'original_price' => 220000,
            'discount_percent' => 20,
            'stock' => 45,
            'image_url' => 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
            'rating' => 4.8,
            'reviews_count' => 87,
            'is_featured' => true,
            'is_flash_sale' => true,
        ]);

        Product::create([
            'category_id' => $catRouter->id,
            'title' => 'MikroTik RouterBOARD RB750Gr3 (hEX Gigabit)',
            'slug' => 'mikrotik-hex-rb750gr3',
            'description' => 'Router gateway standar ISP & RT/RW Net bertenaga Dual Core 880MHz dengan 5 port Gigabit LAN dan dukungan fitur hotspot voucher & load balancing.',
            'specs' => [
                'CPU' => 'Dual Core MT7621A 880MHz',
                'RAM' => '256MB DDR3',
                'Ports' => '5x 10/100/1000 Gigabit LAN',
                'OS' => 'RouterOS License Level 4'
            ],
            'price' => 845000,
            'original_price' => 950000,
            'discount_percent' => 11,
            'stock' => 30,
            'image_url' => 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80',
            'rating' => 5.0,
            'reviews_count' => 410,
            'is_featured' => true,
            'is_flash_sale' => false,
        ]);

        Product::create([
            'category_id' => $catOnu->id,
            'title' => 'Modem ONU XPON GM220-S Dual Band Gigabit (EPON & GPON)',
            'slug' => 'modem-onu-xpon-gm220-s',
            'description' => 'ONU Bridge/PPPoE Auto Switch EPON/GPON dengan Wi-Fi AC1200 dual band 2.4GHz & 5GHz berjangkauan luas.',
            'specs' => [
                'Mode' => 'XPON (EPON & GPON Hybrid)',
                'Wireless' => 'AC1200 Dual Band 2.4/5GHz',
                'LAN' => '1x Gigabit + 3x Megabit',
                'Connector' => 'SC/UPC Blue Port'
            ],
            'price' => 165000,
            'original_price' => 195000,
            'discount_percent' => 15,
            'stock' => 85,
            'image_url' => 'https://images.unsplash.com/photo-1520869562399-e772f142f422?auto=format&fit=crop&w=800&q=80',
            'rating' => 4.9,
            'reviews_count' => 198,
            'is_featured' => true,
            'is_flash_sale' => true,
        ]);

        Product::create([
            'category_id' => $catSwitch->id,
            'title' => 'Ruijie Reyee RG-ES108GD 8-Port Gigabit Unmanaged Metal Switch',
            'slug' => 'ruijie-reyee-rg-es108gd',
            'description' => 'Switch hub casing besi anti-panas dengan proteksi petir 6KV dan 8 port Gigabit penuh.',
            'specs' => [
                'Ports' => '8x RJ45 Gigabit 1000Mbps',
                'Chassis' => 'Full Metal Casing + 6KV Surge',
                'Bandwidth' => '16 Gbps Switching Capacity',
                'Plug & Play' => 'Support Auto MDI/MDIX'
            ],
            'price' => 285000,
            'original_price' => 330000,
            'discount_percent' => 13,
            'stock' => 40,
            'image_url' => 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
            'rating' => 4.8,
            'reviews_count' => 54,
            'is_featured' => false,
            'is_flash_sale' => false,
        ]);

        Product::create([
            'category_id' => $catTools->id,
            'title' => 'Kabel Fiber Optic Dropcore 1 Core 3 Seling 1000 Meter (1 Roll)',
            'slug' => 'kabel-dropcore-1-core-3-seling-1000m',
            'description' => 'Kabel drop cable outdoor FTTH G.657A1 dengan 3 kawat baja penguat tahan tarikan angin kencang.',
            'specs' => [
                'Panjang' => '1000 Meter (1 Drum Roll)',
                'Core' => '1 Core Single Mode (G.657A1)',
                'Seling' => '3 Kawat Baja (1 Utama + 2 Pengapit)',
                'Jacket' => 'LSZH UV Resistant Outdoor'
            ],
            'price' => 380000,
            'original_price' => 450000,
            'discount_percent' => 15,
            'stock' => 25,
            'image_url' => 'https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&w=800&q=80',
            'rating' => 4.9,
            'reviews_count' => 140,
            'is_featured' => true,
            'is_flash_sale' => false,
        ]);
    }
}