<?php

namespace App\Http\Controllers;

use App\Models\MenuCategory;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Spatie\LaravelPdf\Facades\Pdf;
use Illuminate\Support\Facades\Storage;
use App\Models\MenuItem;

class MenucardController extends Controller
{

    public function index()
    {
        $menuCategories = MenuCategory::with('menuItems')->get();

        return Inertia::render('Menu', [
            'menuCategories' => $menuCategories
        ]);
    }

    public function edit()
    {
        $menuCategories = MenuCategory::with('menuItems')->get();

        return Inertia::render('Admin/MenuEdit', [
            'menuCategories' => $menuCategories
        ]);
    }

    public function update(Request $request)
    {
        $categories = $request->input('categories');

        foreach ($categories as $categoryData) {
            $category = MenuCategory::find($categoryData['id']);
            if ($category) {
                $category->update([
                    'name' => $categoryData['name'],
                    'description' => $categoryData['description']
                ]);

                foreach ($categoryData['menu_items'] as $itemData) {
                    $menuItem = $category->menuItems()->find($itemData['id']);
                    if ($menuItem) {
                        $menuItem->update([
                            'name' => $itemData['name'],
                            'description' => $itemData['description'],
                            'price' => $itemData['price']
                        ]);
                    }
                }
            }
        }

        return redirect()->back()->with('success', 'Menu updated successfully');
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

    public function storeCategory(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
        ]);

        MenuCategory::create([
            'name' => $request->name,
            'description' => $request->description,
        ]);

        return redirect()->back()->with('success', 'Category added successfully')
            ->with('menuCategories', MenuCategory::with('menuItems')->get());
    }

    public function destroyCategory($id)
    {
        $category = MenuCategory::findOrFail($id);
        $category->delete();

        return redirect()->back()->with('success', 'Category deleted successfully')
            ->with('menuCategories', MenuCategory::with('menuItems')->get());
    }

    public function storeMenuItem(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'category_id' => 'required|exists:menu_categories,id',
        ]);

        MenuItem::create([
            'name' => $request->name,
            'description' => $request->description,
            'price' => $request->price,
            'category_id' => $request->category_id,
        ]);

        return redirect()->back()->with('success', 'Menu item added successfully')
            ->with('menuCategories', MenuCategory::with('menuItems')->get());
    }

    public function destroyMenuItem($id)
    {
        $menuItem = MenuItem::findOrFail($id);
        $menuItem->delete();

        return redirect()->back()->with('success', 'Menu item deleted successfully')
            ->with('menuCategories', MenuCategory::with('menuItems')->get());
    }

    public function updateCategory(Request $request, $id)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
        ]);

        $category = MenuCategory::findOrFail($id);
        $category->update([
            'name' => $request->name,
            'description' => $request->description,
        ]);

        return redirect()->back()->with('success', 'Category updated successfully')
            ->with('menuCategories', MenuCategory::with('menuItems')->get());
    }

    public function updateMenuItem(Request $request, $id)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'category_id' => 'required|exists:menu_categories,id',
        ]);

        $menuItem = MenuItem::findOrFail($id);
        $menuItem->update([
            'name' => $request->name,
            'description' => $request->description,
            'price' => $request->price,
            'category_id' => $request->category_id,
        ]);

        return redirect()->back()->with('success', 'Menu item updated successfully')
            ->with('menuCategories', MenuCategory::with('menuItems')->get());
    }
}
