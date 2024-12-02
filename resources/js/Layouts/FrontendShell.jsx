import Header from '@/Components/Header';
import ReservationWidget from '@/Components/ReservationWidget';

export default function FrontendShell({ children }) {
    return (
        <>
            <Header />
            {children}
            <ReservationWidget />
        </>
    );
}
