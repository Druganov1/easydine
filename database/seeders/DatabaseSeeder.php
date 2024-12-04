<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Database\Seeders\MenuCategorySeeder;
use Database\Seeders\MenuItemsSeeder;
use Database\Seeders\PermissionsSeeder;


class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        $this->call([
            MenuCategorySeeder::class,
            MenuItemsSeeder::class,
            PermissionsSeeder::class
        ]);

    }
}
