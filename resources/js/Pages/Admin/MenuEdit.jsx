import Modal from '@/Components/Modal';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function MenuEdit() {
    const { menuCategories } = usePage().props;
    const [showAddItemModal, setShowAddItemModal] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [showAddCategoryModal, setShowAddCategoryModal] = useState(false);
    const [editingCategory, setEditingCategory] = useState(null);
    const [editingItem, setEditingItem] = useState(null);

    const { data, setData } = useForm({
        categories: menuCategories,
    });

    const newItemForm = useForm({
        name: '',
        description: '',
        price: '',
        category_id: '',
    });

    const newCategoryForm = useForm({
        name: '',
        description: '',
    });

    const openAddItemModal = (categoryId) => {
        setSelectedCategory(categoryId);
        newItemForm.setData({
            ...newItemForm.data,
            category_id: categoryId,
        });
        setShowAddItemModal(true);
    };

    const openEditItemModal = (item) => {
        setEditingItem(item);
        setSelectedCategory(item.category_id);
        newItemForm.setData({
            name: item.name,
            description: item.description || '',
            price: item.price,
            category_id: item.category_id,
        });
        setShowAddItemModal(true);
    };

    const handleAddMenuItem = (e) => {
        e.preventDefault();
        const url = editingItem
            ? route('menu.items.update', editingItem.id)
            : route('menu.items.store');

        newItemForm.post(url, {
            preserveScroll: true,
            onSuccess: (response) => {
                setShowAddItemModal(false);
                setEditingItem(null);
                newItemForm.reset();
                setData('categories', response.props.menuCategories);
            },
        });
    };

    const openEditCategoryModal = (category) => {
        setEditingCategory(category);
        newCategoryForm.setData({
            name: category.name,
            description: category.description || '',
        });
        setShowAddCategoryModal(true);
    };

    const handleAddCategory = (e) => {
        e.preventDefault();
        const url = editingCategory
            ? route('menu.categories.update', editingCategory.id)
            : route('menu.categories.store');

        newCategoryForm.post(url, {
            preserveScroll: true,
            onSuccess: (response) => {
                setShowAddCategoryModal(false);
                setEditingCategory(null);
                newCategoryForm.reset();
                setData('categories', response.props.menuCategories);
            },
        });
    };

    const handleDeleteMenuItem = (categoryId, itemId) => {
        if (confirm('Weet je zeker dat je dit menu item wilt verwijderen?')) {
            router.delete(route('menu.items.destroy', itemId), {
                preserveScroll: true,
                onSuccess: (response) => {
                    setData('categories', response.props.menuCategories);
                },
            });
        }
    };

    const handleDeleteCategory = (categoryId) => {
        if (
            confirm(
                'Weet je zeker dat je deze categorie wilt verwijderen? Alle menu items in deze categorie worden ook verwijderd.',
            )
        ) {
            router.delete(route('menu.categories.destroy', categoryId), {
                preserveScroll: true,
                onSuccess: (response) => {
                    setData('categories', response.props.menuCategories);
                },
            });
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Menu Bewerken" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="mb-6 flex items-center justify-between">
                        <h2 className="text-2xl font-semibold text-gray-800">
                            Menu Beheer
                        </h2>
                        <button
                            type="button"
                            onClick={() => setShowAddCategoryModal(true)}
                            className="inline-flex items-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                        >
                            <svg
                                className="-ml-1 mr-2 h-5 w-5"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.5}
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M12 4.5v15m7.5-7.5h-15"
                                />
                            </svg>
                            Nieuwe Categorie
                        </button>
                    </div>

                    <div className="space-y-6">
                        {data.categories.map((category) => (
                            <div
                                key={category.id}
                                className="overflow-hidden rounded-lg bg-white shadow"
                            >
                                <div className="border-b border-gray-200 bg-gray-50 px-4 py-4 sm:px-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <div className="flex items-center space-x-2">
                                                <h3 className="text-lg font-medium text-gray-900">
                                                    {category.name}
                                                </h3>
                                                <button
                                                    onClick={() =>
                                                        openEditCategoryModal(
                                                            category,
                                                        )
                                                    }
                                                    className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-500"
                                                >
                                                    <svg
                                                        className="h-5 w-5"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        fill="none"
                                                        viewBox="0 0 24 24"
                                                        strokeWidth={1.5}
                                                        stroke="currentColor"
                                                    >
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10"
                                                        />
                                                    </svg>
                                                </button>
                                            </div>
                                            {category.description && (
                                                <p className="mt-1 text-sm text-gray-500">
                                                    {category.description}
                                                </p>
                                            )}
                                        </div>
                                        <div className="flex space-x-3">
                                            <button
                                                onClick={() =>
                                                    openAddItemModal(
                                                        category.id,
                                                    )
                                                }
                                                className="inline-flex items-center rounded-md bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
                                            >
                                                <svg
                                                    className="-ml-0.5 mr-1.5 h-5 w-5 text-gray-400"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    strokeWidth={1.5}
                                                    stroke="currentColor"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        d="M12 4.5v15m7.5-7.5h-15"
                                                    />
                                                </svg>
                                                Item Toevoegen
                                            </button>
                                            <button
                                                onClick={() =>
                                                    handleDeleteCategory(
                                                        category.id,
                                                    )
                                                }
                                                className="inline-flex items-center rounded-md bg-white px-3 py-2 text-sm font-medium text-red-700 shadow-sm ring-1 ring-inset ring-red-300 hover:bg-red-50"
                                            >
                                                <svg
                                                    className="-ml-0.5 mr-1.5 h-5 w-5 text-red-400"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    strokeWidth={1.5}
                                                    stroke="currentColor"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                                                    />
                                                </svg>
                                                Verwijderen
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div className="px-4 py-5 sm:p-6">
                                    <div className="flow-root">
                                        <ul
                                            role="list"
                                            className="-my-5 divide-y divide-gray-200"
                                        >
                                            {category.menu_items.map((item) => (
                                                <li
                                                    key={item.id}
                                                    className="py-4"
                                                >
                                                    <div className="flex items-center justify-between">
                                                        <div className="min-w-0 flex-1">
                                                            <p className="truncate text-sm font-medium text-gray-900">
                                                                {item.name}
                                                            </p>
                                                            <p className="truncate text-sm text-gray-500">
                                                                {
                                                                    item.description
                                                                }
                                                            </p>
                                                        </div>
                                                        <div className="ml-4 flex items-center space-x-4">
                                                            <p className="text-sm font-medium text-gray-900">
                                                                € {item.price}
                                                            </p>
                                                            <button
                                                                onClick={() =>
                                                                    openEditItemModal(
                                                                        item,
                                                                    )
                                                                }
                                                                className="rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-500"
                                                            >
                                                                <svg
                                                                    className="h-5 w-5"
                                                                    xmlns="http://www.w3.org/2000/svg"
                                                                    fill="none"
                                                                    viewBox="0 0 24 24"
                                                                    strokeWidth={
                                                                        1.5
                                                                    }
                                                                    stroke="currentColor"
                                                                >
                                                                    <path
                                                                        strokeLinecap="round"
                                                                        strokeLinejoin="round"
                                                                        d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10"
                                                                    />
                                                                </svg>
                                                            </button>
                                                            <button
                                                                onClick={() =>
                                                                    handleDeleteMenuItem(
                                                                        category.id,
                                                                        item.id,
                                                                    )
                                                                }
                                                                className="rounded-full p-1 text-red-600 hover:bg-red-50"
                                                            >
                                                                <svg
                                                                    className="h-5 w-5"
                                                                    xmlns="http://www.w3.org/2000/svg"
                                                                    fill="none"
                                                                    viewBox="0 0 24 24"
                                                                    strokeWidth={
                                                                        1.5
                                                                    }
                                                                    stroke="currentColor"
                                                                >
                                                                    <path
                                                                        strokeLinecap="round"
                                                                        strokeLinejoin="round"
                                                                        d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                                                                    />
                                                                </svg>
                                                            </button>
                                                        </div>
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Add Menu Item Modal */}
            <Modal
                show={showAddItemModal}
                onClose={() => {
                    setShowAddItemModal(false);
                    setEditingItem(null);
                    newItemForm.reset();
                }}
            >
                <form onSubmit={handleAddMenuItem} className="p-6">
                    <h2 className="text-lg font-medium text-gray-900">
                        {editingItem ? 'Menu Item Bewerken' : 'Nieuw Menu Item'}
                    </h2>
                    <p className="mt-1 text-sm text-gray-600">
                        Voeg een nieuw item toe aan de menukaart.
                    </p>
                    <div className="mt-6 space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">
                                Naam
                            </label>
                            <input
                                type="text"
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                value={newItemForm.data.name}
                                onChange={(e) =>
                                    newItemForm.setData('name', e.target.value)
                                }
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">
                                Beschrijving
                            </label>
                            <textarea
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                rows={3}
                                value={newItemForm.data.description}
                                onChange={(e) =>
                                    newItemForm.setData(
                                        'description',
                                        e.target.value,
                                    )
                                }
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">
                                Prijs
                            </label>
                            <div className="relative mt-1 rounded-md shadow-sm">
                                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                    <span className="text-gray-500 sm:text-sm">
                                        €
                                    </span>
                                </div>
                                <input
                                    type="number"
                                    step="0.01"
                                    className="block w-full rounded-md border-gray-300 pl-7 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                    value={newItemForm.data.price}
                                    onChange={(e) =>
                                        newItemForm.setData(
                                            'price',
                                            e.target.value,
                                        )
                                    }
                                />
                            </div>
                        </div>
                    </div>
                    <div className="mt-6 flex justify-end space-x-3">
                        <button
                            type="button"
                            onClick={() => setShowAddItemModal(false)}
                            className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                        >
                            Annuleren
                        </button>
                        <button
                            type="submit"
                            className="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                            disabled={newItemForm.processing}
                        >
                            Toevoegen
                        </button>
                    </div>
                </form>
            </Modal>

            {/* Add Category Modal */}
            <Modal
                show={showAddCategoryModal}
                onClose={() => {
                    setShowAddCategoryModal(false);
                    setEditingCategory(null);
                    newCategoryForm.reset();
                }}
            >
                <form onSubmit={handleAddCategory} className="p-6">
                    <h2 className="text-lg font-medium text-gray-900">
                        {editingCategory
                            ? 'Categorie Bewerken'
                            : 'Nieuwe Categorie'}
                    </h2>
                    <p className="mt-1 text-sm text-gray-600">
                        Voeg een nieuwe categorie toe aan de menukaart.
                    </p>
                    <div className="mt-6 space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">
                                Naam
                            </label>
                            <input
                                type="text"
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                value={newCategoryForm.data.name}
                                onChange={(e) =>
                                    newCategoryForm.setData(
                                        'name',
                                        e.target.value,
                                    )
                                }
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">
                                Beschrijving
                            </label>
                            <textarea
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                rows={3}
                                value={newCategoryForm.data.description}
                                onChange={(e) =>
                                    newCategoryForm.setData(
                                        'description',
                                        e.target.value,
                                    )
                                }
                            />
                        </div>
                    </div>
                    <div className="mt-6 flex justify-end space-x-3">
                        <button
                            type="button"
                            onClick={() => setShowAddCategoryModal(false)}
                            className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                        >
                            Annuleren
                        </button>
                        <button
                            type="submit"
                            className="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                            disabled={newCategoryForm.processing}
                        >
                            Toevoegen
                        </button>
                    </div>
                </form>
            </Modal>
        </AuthenticatedLayout>
    );
}
