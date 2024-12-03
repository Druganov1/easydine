<?php

namespace App\Http\Controllers;

use App\Models\MenuCategory;
use Illuminate\Http\Request;
use Inertia\Inertia;



class MenucardController extends Controller
{

    public function index()
    {
        $menuCategories = MenuCategory::all();

        dd($menuCategories[1]->menuItems);
        return Inertia::render('Menu', [
            'menuCategories' => $menuCategories
        ]);
    }
}
