<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;


class MenuItemsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $now = Carbon::now();

        $menuItems = [
            [
                'name' => 'Tiramisu',
                'description' => 'Een heerlijke Italiaanse dessert met mascarpone en cacao.',
                'contains_alcohol' => false,
                'price' => 6.50,
                'category_id' => 9, // Nagerechten
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'name' => 'Bruschetta',
                'description' => 'Geroosterd brood met tomaten en basilicum.',
                'contains_alcohol' => false,
                'price' => 4.75,
                'category_id' => 10, // Voorgerechten
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'name' => 'Biefstuk met peperroomsaus',
                'description' => 'Perfect gebakken biefstuk met een romige peperroomsaus.',
                'contains_alcohol' => false,
                'price' => 18.95,
                'category_id' => 11, // Hoofdgerechten
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'name' => 'Cola',
                'description' => 'Een verfrissende frisdrank.',
                'contains_alcohol' => false,
                'price' => 2.50,
                'category_id' => 12, // Frisdranken
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'name' => 'Koffie',
                'description' => 'Een vers gezette kop koffie.',
                'contains_alcohol' => false,
                'price' => 2.25,
                'category_id' => 13, // Warme dranken
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'name' => 'Pils',
                'description' => 'Een fris en goudgeel bier.',
                'contains_alcohol' => true,
                'price' => 3.00,
                'category_id' => 14, // Bieren
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'name' => 'Chardonnay',
                'description' => 'Een droge, volle witte wijn.',
                'contains_alcohol' => true,
                'price' => 4.50,
                'category_id' => 15, // Wijnen
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'name' => 'Caesarsalade',
                'description' => 'Klassieke salade met kip, croutons en Parmezaanse kaas.',
                'contains_alcohol' => false,
                'price' => 9.95,
                'category_id' => 16, // Salades
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'name' => 'Margherita Pizza',
                'description' => 'Traditionele pizza met tomatensaus, mozzarella en basilicum.',
                'contains_alcohol' => false,
                'price' => 29.99,
                'category_id' => 11, // Hoofdgerechten
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'name' => 'Spaghetti Carbonara',
                'description' => 'Pasta met romige saus, spek en Parmezaanse kaas.',
                'contains_alcohol' => false,
                'price' => 12.00,
                'category_id' => 11, // Hoofdgerechten
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'name' => 'Minestrone Soep',
                'description' => 'Italiaanse groentesoep met pasta en bonen.',
                'contains_alcohol' => false,
                'price' => 5.50,
                'category_id' => 10, // Voorgerechten
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'name' => 'Espresso',
                'description' => 'Sterke Italiaanse koffie.',
                'contains_alcohol' => false,
                'price' => 2.00,
                'category_id' => 13, // Warme dranken
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'name' => 'Tonic',
                'description' => 'Verfrissende tonic met een bittere smaak.',
                'contains_alcohol' => false,
                'price' => 2.75,
                'category_id' => 12, // Frisdranken
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'name' => 'Merlot',
                'description' => 'Een zachte, fruitige rode wijn.',
                'contains_alcohol' => true,
                'price' => 5.00,
                'category_id' => 15, // Wijnen
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'name' => 'Caprese Salade',
                'description' => 'Salade met tomaat, mozzarella en basilicum.',
                'contains_alcohol' => false,
                'price' => 7.50,
                'category_id' => 16, // Salades
                'created_at' => $now,
                'updated_at' => $now,
            ]
        ];

        DB::table('menu_items')->insert($menuItems);
    }
}
