<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use App\Models\ProductImage;
use App\Models\ProductVariant;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    private const PALETTE = [
        ['#1e3a5f', '#3a6ea5'],
        ['#5f1e2e', '#a53a5a'],
        ['#2e5f1e', '#5aa53a'],
        ['#5f4a1e', '#a58a3a'],
        ['#3b1e5f', '#6e3aa5'],
        ['#1e5f54', '#3aa58f'],
    ];

    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@ezzmedals.test'],
            [
                'name' => 'Store Admin',
                'password' => Hash::make('password', ['rounds' => 12]),
                'is_admin' => true,
            ],
        );

        $productImages = storage_path('app/public/products');
        File::ensureDirectoryExists($productImages);

        $categories = [
            'Military Decorations' => 'military-decorations',
            'Sports Medals' => 'sports-medals',
            'Corporate & Events' => 'corporate-events',
            'Commemorative Coins' => 'commemorative-coins',
            'Academic Awards' => 'academic-awards',
        ];

        $products = [
            ['name' => 'Silver Star Medal', 'category' => 'Military Decorations', 'price' => 450, 'sale' => 380, 'stock' => 24, 'featured' => true, 'variants' => ['Standard', 'Gold Plated']],
            ['name' => 'Purple Heart Replica', 'category' => 'Military Decorations', 'price' => 320, 'sale' => null, 'stock' => 15, 'featured' => false, 'variants' => []],
            ['name' => 'Order of the Eagle', 'category' => 'Military Decorations', 'price' => 680, 'sale' => null, 'stock' => 8, 'featured' => true, 'variants' => ['Standard', 'Deluxe Set']],
            ['name' => 'Championship Gold Medal', 'category' => 'Sports Medals', 'price' => 250, 'sale' => 199, 'stock' => 60, 'featured' => true, 'variants' => []],
            ['name' => 'Marathon Finisher Medal', 'category' => 'Sports Medals', 'price' => 180, 'sale' => null, 'stock' => 120, 'featured' => false, 'variants' => ['Small', 'Large']],
            ['name' => 'Football League Trophy Medal', 'category' => 'Sports Medals', 'price' => 290, 'sale' => 240, 'stock' => 45, 'featured' => false, 'variants' => []],
            ['name' => 'Employee of the Year Award', 'category' => 'Corporate & Events', 'price' => 520, 'sale' => null, 'stock' => 30, 'featured' => false, 'variants' => ['Standard', 'With Ribbon']],
            ['name' => 'Company Anniversary Medallion', 'category' => 'Corporate & Events', 'price' => 410, 'sale' => null, 'stock' => 50, 'featured' => true, 'variants' => []],
            ['name' => 'Conference Speaker Award', 'category' => 'Corporate & Events', 'price' => 350, 'sale' => 300, 'stock' => 40, 'featured' => false, 'variants' => []],
            ['name' => 'Ancient Egyptian Commemorative Coin', 'category' => 'Commemorative Coins', 'price' => 150, 'sale' => null, 'stock' => 200, 'featured' => false, 'variants' => ['Bronze', 'Silver', 'Gold']],
            ['name' => 'Cairo Centennial Commemorative', 'category' => 'Commemorative Coins', 'price' => 220, 'sale' => 180, 'stock' => 80, 'featured' => true, 'variants' => []],
            ['name' => 'Olympic Heritage Coin Set', 'category' => 'Commemorative Coins', 'price' => 740, 'sale' => null, 'stock' => 12, 'featured' => false, 'variants' => []],
            ['name' => 'Honors Roll Academic Medal', 'category' => 'Academic Awards', 'price' => 260, 'sale' => null, 'stock' => 90, 'featured' => false, 'variants' => ['Bronze', 'Silver', 'Gold']],
            ['name' => 'Graduation Excellence Medal', 'category' => 'Academic Awards', 'price' => 310, 'sale' => 265, 'stock' => 75, 'featured' => true, 'variants' => []],
            ['name' => 'University Dean Medal', 'category' => 'Academic Awards', 'price' => 490, 'sale' => null, 'stock' => 20, 'featured' => false, 'variants' => []],
        ];

        foreach ($categories as $name => $slug) {
            if (! Category::where('slug', $slug)->exists()) {
                Category::create(['name' => $name, 'slug' => $slug]);
            }
        }

        $i = 0;
        foreach ($products as $data) {
            $category = Category::where('slug', $this->slugify($data['category']))->firstOrFail();

            $slug = $this->slugify($data['name']);

            if (Product::where('slug', $slug)->exists()) {
                continue;
            }

            $imageBase = $productImages.DIRECTORY_SEPARATOR.$slug;

            $this->writeSvg($imageBase.'-1.svg', $data['name'], $i, 1);
            $this->writeSvg($imageBase.'-2.svg', $data['name'], $i, 2);

            $product = Product::create([
                'name' => $data['name'],
                'slug' => $slug,
                'description' => "A premium-quality {$data['category']} piece crafted with attention to detail. ".
                    'Beautifully finished and presented in a protective velvet pouch, ready for display or presentation.',
                'price' => $data['price'],
                'sale_price' => $data['sale'],
                'stock' => $data['stock'],
                'category_id' => $category->id,
                'is_active' => true,
                'is_featured' => $data['featured'],
            ]);

            ProductImage::create(['product_id' => $product->id, 'image_path' => "products/{$slug}-1.svg", 'sort_order' => 1]);
            ProductImage::create(['product_id' => $product->id, 'image_path' => "products/{$slug}-2.svg", 'sort_order' => 2]);

            foreach ($data['variants'] as $variantName) {
                ProductVariant::create([
                    'product_id' => $product->id,
                    'name' => $variantName,
                    'price_modifier' => $variantName === 'Gold' || $variantName === 'Gold Plated' ? 100 : ($variantName === 'Deluxe Set' ? 250 : ($variantName === 'Large' ? 40 : 0)),
                    'stock' => max(5, intdiv($data['stock'], 2)),
                ]);
            }

            $i++;
        }
    }

    private function writeSvg(string $path, string $name, int $i, int $angle): void
    {
        [$from, $to] = self::PALETTE[$i % count(self::PALETTE)];
        $label = Str::limit($name, 18);

        $svg = <<<SVG
        <svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
          <defs>
            <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="{$from}"/>
              <stop offset="100%" stop-color="{$to}"/>
            </linearGradient>
          </defs>
          <rect width="800" height="800" fill="url(#g)"/>
          <circle cx="400" cy="400" r="280" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="14"/>
          <circle cx="400" cy="400" r="210" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="8"/>
          <path d="M400 120 A280 280 0 0 1 680 400" fill="none" stroke="rgba(255,255,255,0.5)" stroke-width="10"/>
          <text x="400" y="390" text-anchor="middle" font-family="Georgia, serif" font-size="62" fill="#ffffff" font-weight="bold">{$label}</text>
          <text x="400" y="455" text-anchor="middle" font-family="Georgia, serif" font-size="26" fill="rgba(255,255,255,0.85)">EZZ AGENCY</text>
        </svg>
        SVG;

        File::put($path, $svg);
    }

    private function slugify(string $value): string
    {
        return Str::slug($value, '-');
    }
}