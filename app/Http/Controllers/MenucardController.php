<?php

namespace App\Http\Controllers;

use App\Models\MenuCategory;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Spatie\LaravelPdf\Facades\Pdf;
use Illuminate\Support\Facades\Storage;

class MenucardController extends Controller
{

    public function index()
    {
        $menuCategories = MenuCategory::with('menuItems')->get();

        return Inertia::render('Menu', [
            'menuCategories' => $menuCategories
        ]);
    }

    public function newOrderView()
    {
        $menuCategories = MenuCategory::with('menuItems')->get();

        return Inertia::render('Servers/NewOrder', [
            'menuCategories' => $menuCategories
        ]);
    }

    public function showMenuPDF()
    {
        $menuCategories = MenuCategory::with('menuItems')->get();


        // Generate the PDF
        $pdf = Pdf::view('pdf_templates.menucard', ['menuCategories' => $menuCategories])
            ->disk('public')
            ->save('pdf/menukaart.pdf'); // Save using the full storage path



        return $pdf;
    }
}
