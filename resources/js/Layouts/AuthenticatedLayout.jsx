import AppSidebar from '@/Components/AppSidebar';

export default function AuthenticatedLayout({ header, children }) {
    return (
        <div className="flex flex-row">
            <AppSidebar />
            <main className="flex-1">
                <div className="py-12">
                    <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                        {children}
                    </div>
                </div>
            </main>
        </div>
    );
}
