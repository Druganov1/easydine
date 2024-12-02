import { useState } from 'react';
export default function ReservationWidget() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleForm = () => {
        setIsOpen((prev) => !prev);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        // Handle form submission here (e.g., send data to the server)
        alert('Reservation submitted!');
        setIsOpen(false); // Close the form after submission
    };
    return (
        <div className="fixed bottom-0 right-0 m-4 rounded-lg bg-blue-500 p-4 text-white shadow-lg transition-all duration-300">
            <div onClick={toggleForm} className="cursor-pointer">
                <h2 className="font-semibold">Make a Reservation</h2>
                <p>{isOpen ? 'Close' : 'Open Form'}</p>
            </div>
            {isOpen && (
                <div className="mt-4 rounded-md bg-white p-4 text-gray-900 shadow-md">
                    <form onSubmit={handleSubmit}>
                        <label className="mb-2 block" htmlFor="name">
                            Name:
                        </label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            required
                            className="mb-4 w-full rounded-md border border-gray-300 p-2"
                        />

                        <label className="mb-2 block" htmlFor="date">
                            Date:
                        </label>
                        <input
                            type="date"
                            id="date"
                            name="date"
                            required
                            className="mb-4 w-full rounded-md border border-gray-300 p-2"
                        />

                        <label className="mb-2 block" htmlFor="time">
                            Time:
                        </label>
                        <input
                            type="time"
                            id="time"
                            name="time"
                            required
                            className="mb-4 w-full rounded-md border border-gray-300 p-2"
                        />

                        <label className="mb-2 block" htmlFor="guests">
                            Number of Guests:
                        </label>
                        <input
                            type="number"
                            id="guests"
                            name="guests"
                            min="1"
                            required
                            className="mb-4 w-full rounded-md border border-gray-300 p-2"
                        />

                        <button
                            type="submit"
                            className="w-full rounded-md bg-blue-500 py-2 text-white hover:bg-blue-600"
                        >
                            Submit Reservation
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
}
