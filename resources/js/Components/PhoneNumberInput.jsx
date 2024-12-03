import { Icon } from '@iconify/react';
import { useEffect, useRef, useState } from 'react';

const countries = [
    { code: '+1', name: 'United States', iso: 'us' },
    { code: '+1', name: 'Canada', iso: 'ca' },
    { code: '+7', name: 'Russia', iso: 'ru' },
    { code: '+20', name: 'Egypt', iso: 'eg' },
    { code: '+27', name: 'South Africa', iso: 'za' },
    { code: '+30', name: 'Greece', iso: 'gr' },
    { code: '+31', name: 'Netherlands', iso: 'nl' },
    { code: '+32', name: 'Belgium', iso: 'be' },
    { code: '+33', name: 'France', iso: 'fr' },
    { code: '+34', name: 'Spain', iso: 'es' },
    { code: '+36', name: 'Hungary', iso: 'hu' },
    { code: '+39', name: 'Italy', iso: 'it' },
    { code: '+40', name: 'Romania', iso: 'ro' },
    { code: '+44', name: 'United Kingdom', iso: 'gb' },
    { code: '+45', name: 'Denmark', iso: 'dk' },
    { code: '+46', name: 'Sweden', iso: 'se' },
    { code: '+47', name: 'Norway', iso: 'no' },
    { code: '+48', name: 'Poland', iso: 'pl' },
    { code: '+49', name: 'Germany', iso: 'de' },
    { code: '+51', name: 'Peru', iso: 'pe' },
    { code: '+52', name: 'Mexico', iso: 'mx' },
    { code: '+53', name: 'Cuba', iso: 'cu' },
    { code: '+54', name: 'Argentina', iso: 'ar' },
    { code: '+55', name: 'Brazil', iso: 'br' },
    { code: '+56', name: 'Chile', iso: 'cl' },
    { code: '+57', name: 'Colombia', iso: 'co' },
    { code: '+58', name: 'Venezuela', iso: 've' },
    { code: '+60', name: 'Malaysia', iso: 'my' },
    { code: '+61', name: 'Australia', iso: 'au' },
    { code: '+62', name: 'Indonesia', iso: 'id' },
    { code: '+63', name: 'Philippines', iso: 'ph' },
    { code: '+64', name: 'New Zealand', iso: 'nz' },
    { code: '+65', name: 'Singapore', iso: 'sg' },
    { code: '+66', name: 'Thailand', iso: 'th' },
    { code: '+81', name: 'Japan', iso: 'jp' },
    { code: '+82', name: 'South Korea', iso: 'kr' },
    { code: '+84', name: 'Vietnam', iso: 'vn' },
    { code: '+86', name: 'China', iso: 'cn' },
    { code: '+90', name: 'Turkey', iso: 'tr' },
    { code: '+91', name: 'India', iso: 'in' },
    { code: '+92', name: 'Pakistan', iso: 'pk' },
    { code: '+93', name: 'Afghanistan', iso: 'af' },
    { code: '+94', name: 'Sri Lanka', iso: 'lk' },
    { code: '+95', name: 'Myanmar', iso: 'mm' },
    { code: '+98', name: 'Iran', iso: 'ir' },
    { code: '+212', name: 'Morocco', iso: 'ma' },
    { code: '+213', name: 'Algeria', iso: 'dz' },
    { code: '+216', name: 'Tunisia', iso: 'tn' },
    { code: '+218', name: 'Libya', iso: 'ly' },
    { code: '+220', name: 'Gambia', iso: 'gm' },
    { code: '+221', name: 'Senegal', iso: 'sn' },
    { code: '+222', name: 'Mauritania', iso: 'mr' },
    { code: '+223', name: 'Mali', iso: 'ml' },
    { code: '+224', name: 'Guinea', iso: 'gn' },
    { code: '+225', name: 'Ivory Coast', iso: 'ci' },
    { code: '+226', name: 'Burkina Faso', iso: 'bf' },
    { code: '+227', name: 'Niger', iso: 'ne' },
    { code: '+228', name: 'Togo', iso: 'tg' },
    { code: '+229', name: 'Benin', iso: 'bj' },
    { code: '+230', name: 'Mauritius', iso: 'mu' },
    { code: '+231', name: 'Liberia', iso: 'lr' },
    { code: '+232', name: 'Sierra Leone', iso: 'sl' },
    { code: '+233', name: 'Ghana', iso: 'gh' },
    { code: '+234', name: 'Nigeria', iso: 'ng' },
    { code: '+235', name: 'Chad', iso: 'td' },
    { code: '+236', name: 'Central African Republic', iso: 'cf' },
    { code: '+237', name: 'Cameroon', iso: 'cm' },
    { code: '+238', name: 'Cape Verde', iso: 'cv' },
    { code: '+239', name: 'Sao Tome and Principe', iso: 'st' },
    { code: '+240', name: 'Equatorial Guinea', iso: 'gq' },
    { code: '+241', name: 'Gabon', iso: 'ga' },
    { code: '+242', name: 'Republic of the Congo', iso: 'cg' },
    { code: '+243', name: 'Democratic Republic of the Congo', iso: 'cd' },
    { code: '+244', name: 'Angola', iso: 'ao' },
    { code: '+245', name: 'Guinea-Bissau', iso: 'gw' },
    { code: '+246', name: 'British Indian Ocean Territory', iso: 'io' },
    { code: '+247', name: 'Ascension Island', iso: 'ac' },
    { code: '+248', name: 'Seychelles', iso: 'sc' },
    { code: '+249', name: 'Sudan', iso: 'sd' },
    { code: '+250', name: 'Rwanda', iso: 'rw' },
    { code: '+251', name: 'Ethiopia', iso: 'et' },
    { code: '+252', name: 'Somalia', iso: 'so' },
    { code: '+253', name: 'Djibouti', iso: 'dj' },
    { code: '+254', name: 'Kenya', iso: 'ke' },
    { code: '+255', name: 'Tanzania', iso: 'tz' },
    { code: '+256', name: 'Uganda', iso: 'ug' },
    { code: '+257', name: 'Burundi', iso: 'bi' },
    { code: '+258', name: 'Mozambique', iso: 'mz' },
    { code: '+260', name: 'Zambia', iso: 'zm' },
    { code: '+261', name: 'Madagascar', iso: 'mg' },
    { code: '+262', name: 'Réunion', iso: 're' },
    { code: '+263', name: 'Zimbabwe', iso: 'zw' },
    { code: '+264', name: 'Namibia', iso: 'na' },
    { code: '+265', name: 'Malawi', iso: 'mw' },
    { code: '+266', name: 'Lesotho', iso: 'ls' },
    { code: '+267', name: 'Botswana', iso: 'bw' },
    { code: '+268', name: 'Eswatini', iso: 'sz' },
    { code: '+269', name: 'Comoros', iso: 'km' },
    { code: '+290', name: 'Saint Helena', iso: 'sh' },
    { code: '+291', name: 'Eritrea', iso: 'er' },
    { code: '+297', name: 'Aruba', iso: 'aw' },
    { code: '+298', name: 'Faroe Islands', iso: 'fo' },
    { code: '+299', name: 'Greenland', iso: 'gl' },
];
export default function PhoneNumberInput({ value, onChange, onCountryChange }) {
    const [selectedCountry, setSelectedCountry] = useState(countries[6]);
    const [phoneNumber, setPhoneNumber] = useState(value || '');
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [typedChars, setTypedChars] = useState('');
    const dropdownRef = useRef(null);
    const wrapperRef = useRef(null);

    const handleCountrySelect = (country) => {
        setSelectedCountry(country);
        setDropdownOpen(false);
        if (onCountryChange) {
            onCountryChange(country); // Call the country change handler
        }
    };

    const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    useEffect(() => {
        if (!dropdownOpen) return;

        const handleKeydown = (event) => {
            if (event.key === 'Backspace') {
                setTypedChars((prev) => prev.slice(0, -1));
                return;
            }

            if (event.key.length === 1) {
                setTypedChars((prev) => prev + event.key.toLowerCase());
            }
        };

        const matchCountry = () => {
            const match = countries.find((country) =>
                country.name.toLowerCase().startsWith(typedChars),
            );

            if (match) {
                const index = countries.findIndex(
                    (country) => country.iso === match.iso,
                );
                const dropdown = dropdownRef.current;
                if (dropdown) {
                    const matchedElement = dropdown.children[index];
                    if (matchedElement) {
                        matchedElement.scrollIntoView({ behavior: 'smooth' });
                    }
                }
            }
        };

        const timer = setTimeout(() => setTypedChars(''), 1000);

        document.addEventListener('keydown', handleKeydown);
        matchCountry();

        return () => {
            document.removeEventListener('keydown', handleKeydown);
            clearTimeout(timer);
        };
    }, [typedChars, dropdownOpen]);

    return (
        <div
            ref={wrapperRef}
            className={`relative mt-1 w-full flex-1 rounded-md border border-gray-300 ${
                dropdownOpen ? 'ring ring-blue-500' : ''
            }`}
        >
            <div className="flex w-full items-center bg-white">
                <div
                    className="flex cursor-pointer items-center px-2"
                    onClick={toggleDropdown}
                >
                    <Icon
                        icon={`flag:${selectedCountry.iso}-4x3`}
                        width="24"
                        height="18"
                    />
                    <span className="ml-2">
                        <Icon
                            icon={
                                dropdownOpen
                                    ? 'ri:arrow-up-s-fill'
                                    : 'ri:arrow-down-s-fill'
                            }
                        />
                    </span>
                </div>
                <input
                    type="tel"
                    className="w-full flex-1 rounded-md border-none px-2 py-2 focus:outline-none focus:ring-0"
                    placeholder="Phone number"
                    value={phoneNumber}
                    onChange={(e) => {
                        setPhoneNumber(e.target.value);
                        onChange(e.target.value); // Call onChange to update the phone number in parent
                    }}
                    onFocus={() => setDropdownOpen(true)}
                    required
                />
            </div>
            {dropdownOpen && (
                <div
                    ref={dropdownRef}
                    className="absolute left-0 z-10 mt-1 max-h-60 w-full overflow-y-auto rounded-md border border-gray-300 bg-white shadow-lg"
                >
                    {countries.map((country) => (
                        <div
                            key={country.iso}
                            className={`flex cursor-pointer items-center px-2 py-2 hover:bg-gray-100 ${
                                selectedCountry.iso === country.iso
                                    ? 'bg-gray-100'
                                    : ''
                            }`}
                            onClick={() => handleCountrySelect(country)}
                        >
                            <Icon
                                icon={`flag:${country.iso}-4x3`}
                                width="24"
                                height="18"
                            />
                            <span className="ml-2">
                                {country.name} ({country.code})
                            </span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
