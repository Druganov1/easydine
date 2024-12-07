<?php

namespace App\Http\Controllers;

use App\Models\MenuCategory;
use Illuminate\Http\Request;
use Inertia\Inertia;


class DiningController extends Controller
{
    public function newOrderView()
    {
        $menuCategories = MenuCategory::with('menuItems')->get();

        return Inertia::render('Servers/NewOrder', [
            'menuCategories' => $menuCategories
        ]);
    }

}
