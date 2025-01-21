import { Icon } from '@iconify/react';
import { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import PhoneNumberInput from './PhoneNumberInput';

export default function ReservationWidget() {
    const [step, setStep] = useState(0); // 0: Closed, 1: Select Details, 2: Enter Personal Info
    const [reservationDetails, setReservationDetails] = useState({
        guests: 2,
        date: '2024-12-03',
        timeSlot: '',
        firstName: '',
        lastName: '',
        email: '',
        phoneNumber: '',
        remarks: '',
        countryCode: '+31',
    });

    const handleCountryChange = (country) => {
        setReservationDetails((prevDetails) => ({
            ...prevDetails,
            countryCode: country.code, // Update the country code in state
        }));
    };

    const checkAvailability = (date) => {
        axios
            .get(route('api.reservations.timeslots'), {
                params: {
                    date: date, // This should be in 'd-m-Y' format
                },
            })
            .then((response) => {
                console.log(response.data); // Handle the response data
            })
            .catch((error) => {
                console.error('Error fetching timeslots:', error);
            });
    };

    const placeReservation = () => {
        axios
            .post(route('api.reservations.create'), reservationDetails)
            .then((response) => {
                setStep(3);
            })
            .catch((error) => {
                console.error('Error placing reservation:', error);
            });
    };

    const handleNextStep = () => {
        setStep((prev) => Math.min(prev + 1, 2)); // Move to the next step
    };

    const handlePreviousStep = () => {
        setStep((prev) => Math.max(prev - 1, 0)); // Move to the previous step
    };

    const pickDate = (e) => {
        console.log(date);
    };

    const generateTimeSlots = () => {
        const slots = [];
        const start = new Date();
        start.setHours(17, 0, 0); // Set to 17:00
        const end = new Date();
        end.setHours(22, 0, 0); // Set to 23:45, the last slot before midnight

        // Generate time slots in 15-minute increments
        while (start <= end) {
            const hours = start.getHours().toString().padStart(2, '0');
            const minutes = start.getMinutes().toString().padStart(2, '0');
            slots.push(`${hours}:${minutes}`);
            start.setMinutes(start.getMinutes() + 15); // Increment by 15 minutes
        }

        console.log(slots);
        return slots;
    };

    const isMonday = (date) => {
        return date.getDay() === 1; // 1 is monday
    };

    // Call to generate time slots for testing
    const timeSlots = generateTimeSlots();

    const today = new Date();

    // Calculate one month from today
    const oneMonthFromNow = new Date();
    oneMonthFromNow.setMonth(today.getMonth() + 1);

    return (
        <div
            className={`fixed bottom-0 right-0 m-4 rounded-xl shadow-lg transition-all duration-300 ${
                step === 0
                    ? 'h-auto w-48 bg-[#b66d33] text-white'
                    : step === 1
                      ? 'h-[50vh] w-[25%] bg-white text-gray-800'
                      : 'h-[85vh] w-[58%] bg-white text-gray-800'
            }`}
        >
            {/* Header */}
            <div
                className={`cursor-pointer bg-[#b66d33] p-2 ${
                    step === 0
                        ? 'rounded-lg text-center'
                        : 'grid grid-cols-3 rounded-t-xl border-b border-gray-300'
                }`}
                onClick={() => {
                    if (step === 0) setStep(1); // Open the widget
                }}
            >
                {step === 0 ? (
                    <h2 className="font-semibold">Book a table</h2>
                ) : (
                    <>
                        <button
                            onClick={handlePreviousStep}
                            className="flex-shrink-0 place-self-start rounded-full bg-[#9a5728]/30 p-2 text-white"
                        >
                            <Icon
                                icon={
                                    step === 1
                                        ? 'eva:close-fill'
                                        : 'eva:arrow-ios-back-fill'
                                }
                                className="size-5"
                            />
                        </button>
                        <h2 className="flex-grow place-self-center text-center font-semibold text-white">
                            {step === 1 ? 'Details' : 'Checkout'}
                        </h2>
                    </>
                )}
            </div>

            {/* Content */}
            {step === 1 && (
                <div className="space-y-4 p-4">
                    <h3 className="text-xl font-bold">
                        Step 1: Choose Details
                    </h3>
                    <div>
                        <label
                            className="block text-sm font-medium"
                            htmlFor="guests"
                        >
                            Number of Guests (2-8):
                        </label>
                        <input
                            type="number"
                            id="guests"
                            name="guests"
                            min="2"
                            max="8"
                            value={reservationDetails.guests}
                            onChange={(e) => {
                                const value = e.target.value;

                                // Ensure value is empty (clearing input) or between 1 and 20
                                if (
                                    value === '' ||
                                    (Number(value) >= 1 && Number(value) <= 20)
                                ) {
                                    setReservationDetails({
                                        ...reservationDetails,
                                        guests: value,
                                    });
                                }
                            }}
                            onKeyDown={(e) => {
                                // Allow only numbers (0-9), backspace, and other control keys
                                const char = String.fromCharCode(
                                    e.fromCharCode,
                                );
                                if (
                                    !/^[0-9]$/.test(char) &&
                                    e.fromCharCode !== 0
                                ) {
                                    e.preventDefault();
                                }
                            }}
                            required
                            className="mt-1 w-full rounded-md border border-gray-300 p-2"
                        />
                    </div>
                    <div>
                        <label
                            className="block text-sm font-medium"
                            htmlFor="date"
                        >
                            Date:
                        </label>
                        <div className="mt-1 w-full max-w-md">
                            <DatePicker
                                selected={new Date(reservationDetails.date)}
                                onChange={(date) => {
                                    checkAvailability(
                                        date.toISOString().split('T')[0],
                                    );
                                    setReservationDetails({
                                        ...reservationDetails,
                                        date: date.toISOString().split('T')[0],
                                    });
                                }}
                                filterDate={(date) => date.getDay() !== 0} // Disable Sundays
                                dateFormat="dd-MM-yyyy" // Specify the date format
                                placeholderText="Select a date"
                                className="w-full rounded-md border border-gray-300 p-2" // Match the styling
                                wrapperClassName="react-datepicker-wrapper" // Add wrapper class
                                minDate={today} // Set minimum date to today
                                maxDate={oneMonthFromNow} // Set maximum date to one month from now
                                customInput={
                                    <input
                                        type="text"
                                        className="w-full rounded-md border border-gray-300 p-2"
                                        placeholder="Select a date"
                                        readOnly // Prevent manual input
                                        onFocus={(e) => e.target.blur()} // Immediately blur on focus
                                        style={{ cursor: 'pointer' }} // Change cursor to pointer
                                    />
                                }
                            />
                        </div>
                    </div>
                    <div>
                        <label
                            className="block text-sm font-medium"
                            htmlFor="timeSlot"
                        >
                            Time:{' '}
                            <span className="text-xs italic text-slate-500">
                                Every reservation has a time of 2 hours
                            </span>
                        </label>
                        <select
                            id="timeSlot"
                            name="timeSlot"
                            value={reservationDetails.timeSlot}
                            onChange={(e) => {
                                setReservationDetails({
                                    ...reservationDetails,
                                    timeSlot: e.target.value,
                                });
                            }}
                            required
                            className="mt-2 w-full rounded-md border border-gray-300 p-2"
                        >
                            <option value="">Select Time Slot</option>
                            {timeSlots.map((slot, index) => (
                                <option key={index} value={slot}>
                                    {slot}
                                </option>
                            ))}
                        </select>
                    </div>
                    <button
                        onClick={handleNextStep}
                        disabled={reservationDetails.timeSlot === ''}
                        className={`w-full rounded-md bg-blue-500 py-2 text-white hover:bg-blue-600 disabled:bg-blue-400 ${reservationDetails.timeSlot === '' && 'cursor-not-allowed'}`}
                    >
                        {reservationDetails.timeSlot === ''
                            ? 'Select a time'
                            : 'Next'}
                    </button>
                </div>
            )}

            {step === 2 && (
                <div className="flex flex-col items-center space-y-4 p-4">
                    <h3 className="mt-10 max-w-[22ch] text-center text-3xl font-normal">
                        Your reservation is for
                        <span className="font-black">
                            {' '}
                            {reservationDetails.guests}{' '}
                        </span>
                        guests, on{' '}
                        <span className="font-black">
                            {new Date(
                                reservationDetails.date,
                            ).toLocaleDateString('en-GB', {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric',
                            })}{' '}
                        </span>
                        at{' '}
                        <span className="font-black">
                            {reservationDetails.timeSlot}.
                        </span>
                    </h3>
                    <div className="w-1/2 space-y-3 rounded-lg border p-9">
                        <div className="space-x-0">
                            <p className="text-xl font-black">
                                Your contact details
                            </p>
                            <p>
                                You will recieve a confirmation of your
                                reservation by email.
                            </p>
                        </div>
                        <div className="flex justify-between gap-3">
                            <div className="flex-1">
                                <input
                                    type="text"
                                    placeholder="First Name"
                                    value={reservationDetails.firstName}
                                    onChange={(e) =>
                                        setReservationDetails({
                                            ...reservationDetails,
                                            firstName: e.target.value,
                                        })
                                    }
                                    className="mt-1 w-full rounded-md border border-gray-300 p-2"
                                    required
                                />
                            </div>
                            <div className="flex-1">
                                <input
                                    type="text"
                                    value={reservationDetails.lastName}
                                    onChange={(e) =>
                                        setReservationDetails({
                                            ...reservationDetails,
                                            lastName: e.target.value,
                                        })
                                    }
                                    placeholder="Last Name"
                                    className="mt-1 w-full rounded-md border border-gray-300 p-2"
                                    required
                                />
                            </div>
                        </div>

                        <div className="flex justify-between gap-3">
                            <div className="flex-1">
                                <input
                                    type="email"
                                    value={reservationDetails.email}
                                    onChange={(e) =>
                                        setReservationDetails({
                                            ...reservationDetails,
                                            email: e.target.value,
                                        })
                                    }
                                    placeholder="Email"
                                    className="mt-1 w-full rounded-md border border-gray-300 p-2"
                                    required
                                />
                            </div>
                            <div className="flex-1">
                                <PhoneNumberInput
                                    value={reservationDetails.phoneNumber}
                                    onChange={(phone) =>
                                        setReservationDetails({
                                            // Update phone number
                                            ...reservationDetails,
                                            phoneNumber: phone, // Update phone number in state
                                        })
                                    }
                                    onCountryChange={handleCountryChange}
                                />
                            </div>
                        </div>

                        <div>
                            <textarea
                                value={reservationDetails.remarks}
                                onChange={(e) =>
                                    setReservationDetails({
                                        ...reservationDetails,
                                        remarks: e.target.value,
                                    })
                                }
                                placeholder="Do you have important dietary requirements, allergies or other remarks?"
                                className="mt-1 w-full rounded-md border border-gray-300 p-2"
                                rows="3"
                            ></textarea>
                        </div>
                    </div>
                    <div className="flex justify-between">
                        <button
                            onClick={placeReservation}
                            className="rounded-md bg-[#b66d33] px-4 py-2 text-white hover:bg-[#9a5728]"
                        >
                            Book now
                        </button>
                    </div>
                </div>
            )}

            {step === 3 && (
                <div className="flex flex-col items-center space-y-4 p-4">
                    <h3 className="text-xl font-bold">
                        Your reservation has been placed
                    </h3>
                    <p>
                        You will recieve a confirmation of your reservation by
                        email.
                    </p>
                    <button
                        onClick={() => setStep(0)}
                        className="rounded-md bg-[#b66d33] px-4 py-2 text-white hover:bg-[#9a5728]"
                    >
                        Close
                    </button>
                </div>
            )}
        </div>
    );
}
