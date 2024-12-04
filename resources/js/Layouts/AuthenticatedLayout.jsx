import AppSidebar from '@/Components/AppSidebar';

export default function AuthenticatedLayout({ header, children }) {
    return (
        <div className="flex flex-row">
            <AppSidebar />
            <main className="flex-1">{children}</main>
        </div>
    );
}
