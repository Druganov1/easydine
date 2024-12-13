import AppSidebar from '@/Components/AppSidebar';

export default function AuthenticatedLayout({ header, children }) {
    return (
        <div className="flex flex-row">
            <AppSidebar />
            <main className="flex-1">
                <div className="py-10">
                    <div className="container mx-auto max-w-7xl lg:px-8">
                        {children}
                    </div>
                </div>
            </main>
        </div>
    );
}
