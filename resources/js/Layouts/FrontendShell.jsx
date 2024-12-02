import Header from '@/Components/Header';

export default function FrontendShell({ children }) {
    return (
        <>
            <Header />
            {children}
        </>
    );
}
