import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';

export default function CustomerLogin({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('customer.login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <div>
            <Head title="Inloggen" />
            <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4 py-12 sm:px-6 lg:px-8">
                <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-lg">
                    <div className="text-center">
                        <img
                            src="/assets/img/brand-logo.png"
                            alt="EasyDine Logo"
                            className="mx-auto h-16 w-auto"
                        />
                        <h2 className="mt-6 text-2xl font-extrabold text-gray-900">
                            Welkom bij EasyDine
                        </h2>
                        <p className="mt-2 text-sm text-gray-600">
                            Log in om uw reserveringen te beheren en meer.
                        </p>
                    </div>

                    {status && (
                        <div className="mb-4 text-sm font-medium text-green-600">
                            {status}
                        </div>
                    )}

                    <form className="mt-8 space-y-6" onSubmit={submit}>
                        <div className="space-y-3 rounded-md shadow-sm">
                            <div>
                                <InputLabel
                                    htmlFor="email"
                                    value="E-mailadres"
                                />
                                <TextInput
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={data.email}
                                    className="relative block w-full rounded-md border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                                    placeholder="Voer uw e-mailadres in"
                                    autoComplete="username"
                                    onChange={(e) =>
                                        setData('email', e.target.value)
                                    }
                                />
                                <InputError
                                    message={errors.email}
                                    className="mt-2"
                                />
                            </div>
                            <div className="mt-4">
                                <InputLabel
                                    htmlFor="password"
                                    value="Wachtwoord"
                                />
                                <TextInput
                                    id="password"
                                    name="password"
                                    type="password"
                                    value={data.password}
                                    className="relative block w-full rounded-md border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
                                    placeholder="Voer uw wachtwoord in"
                                    autoComplete="current-password"
                                    onChange={(e) =>
                                        setData('password', e.target.value)
                                    }
                                />
                                <InputError
                                    message={errors.password}
                                    className="mt-2"
                                />
                            </div>
                        </div>

                        <div className="mt-4 flex items-center justify-between">
                            <label className="flex items-center text-sm">
                                <Checkbox
                                    name="remember"
                                    checked={data.remember}
                                    onChange={(e) =>
                                        setData('remember', e.target.checked)
                                    }
                                />
                                <span className="ms-2 text-gray-600">
                                    Onthoud mij
                                </span>
                            </label>

                            {canResetPassword && (
                                <Link
                                    href={route('password.request')}
                                    className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
                                >
                                    Wachtwoord vergeten?
                                </Link>
                            )}
                        </div>

                        <div>
                            <button
                                type="submit"
                                className="mt-6 w-full rounded-md bg-indigo-600 px-4 py-2 text-center font-semibold text-white hover:bg-indigo-700"
                                disabled={processing}
                            >
                                Inloggen
                            </button>
                        </div>
                    </form>

                    <p className="mt-6 text-center text-sm text-gray-600">
                        Nog geen account?{' '}
                        <Link
                            href={route('customer.register')}
                            className="font-medium text-indigo-600 hover:text-indigo-500"
                        >
                            Registreer hier
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
