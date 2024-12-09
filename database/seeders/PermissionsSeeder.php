<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;

class PermissionsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
       // Clear any cached permissions or roles
       app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();

       // Define roles without spaces
       $roles = [
           'kitchenStaff',
           'servers',
           'bartenders',
           'management',
           'customer',
       ];

       // Create roles
       foreach ($roles as $role) {
           Role::firstOrCreate(['name' => $role]);
       }
    }
}
