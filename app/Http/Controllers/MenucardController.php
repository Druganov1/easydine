<?php

namespace App\Http\Controllers;

use App\Models\MenuCategory;
use Illuminate\Http\Request;
use Inertia\Inertia;



class MenucardController extends Controller
{

    public function index()
    {
        $menuCategories = MenuCategory::with('menuItems')->get();

        return Inertia::render('Menu', [
            'menuCategories' => $menuCategories
        ]);
    }
}
