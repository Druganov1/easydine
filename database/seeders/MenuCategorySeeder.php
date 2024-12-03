<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;


class MenuCategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {

        $now = Carbon::now();

        $categories = [
            [
                'name' => 'Nagerechten',
                'description' => 'Zoete en heerlijke lekkernijen.',
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'name' => 'Voorgerechten',
                'description' => 'Lichte gerechten om mee te beginnen.',
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'name' => 'Hoofdgerechten',
                'description' => 'Vullende en stevige maaltijden.',
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'name' => 'Frisdranken',
                'description' => 'Verfrissende drankjes en meer.',
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'name' => 'Warme dranken',
                'description' => 'Koffie, thee en meer.',
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'name' => 'Bieren',
                'description' => 'Verschillende soorten bieren.',
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'name' => 'Wijnen',
                'description' => 'Rode, witte en rosé wijnen.',
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'name' => 'Salades',
                'description' => 'Verse en gezonde gerechten.',
                'created_at' => $now,
                'updated_at' => $now,
            ],
        ];

        DB::table('menu_categories')->insert($categories);
    }
}
