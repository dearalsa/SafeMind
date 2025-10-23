import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Login" />

            {status && (
                <div className="mb-4 text-sm font-medium text-green-600">
                    {status}
                </div>
            )}

            <h1 className="text-2xl font-aclonica text-center text-gray-800 mb-6 mt-4">
                Welcome!
            </h1>

            <form onSubmit={submit}>
                <div className="mt-4 font-fredoka">
                    <InputLabel htmlFor="email" value="Email" />

                    <TextInput
                        id="email"
                        type="email"
                        placeholder="Masukkan email"
                        name="email"
                        value={data.email}
                        className="w-full border-0 border-b border-black bg-transparent placeholder-gray-500 text-gray-800 rounded-none shadow-none focus:outline-none focus:ring-0 focus:border-black focus:shadow-none transition-none"
                        autoComplete="username"
                        isFocused={true}
                        onChange={(e) => setData('email', e.target.value)}
                    />

                    <InputError message={errors.email} className="mt-2" />
                </div>

                <div className="mt-4 font-fredoka">
                    <InputLabel htmlFor="password" value="Password" />

                    <TextInput
                        id="password"
                        type="password"
                        placeholder="Masukkan password"
                        name="password"
                        value={data.password}
                        className="w-full border-0 border-b border-black bg-transparent placeholder-gray-500 text-gray-800 rounded-none shadow-none focus:outline-none focus:ring-0 focus:border-black focus:shadow-none transition-none"
                        autoComplete="current-password"
                        onChange={(e) => setData('password', e.target.value)}
                    />

                    <InputError message={errors.password} className="mt-2" />
                </div>

                <div className="mt-4 block font-fredoka">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                        type="checkbox"
                        name="remember"
                        checked={data.remember}
                        onChange={(e) => setData('remember', e.target.checked)}
                        className="appearance-none h-4 w-4 border border-black rounded-md
                            checked:bg-[#EAA1A1] checked:border-black
                            focus:outline-none focus:ring-0
                            hover:border-black
                            transition-none bg-transparent"
                    />
                    <span className="text-sm text-gray-700 hover:text-gray-900">
                        Remember me
                    </span>
                </label>
                </div>

                <div className="mt-4 flex items-center justify-end">
                    {canResetPassword && (
                        <Link
                            href={route('password.request')}
                            className="rounded-md underline text-gray-800 focus:outline-none focus:ring-offset-2"
                        >
                            Forgot your password?
                        </Link>
                    )}

                    <PrimaryButton className="ms-4" disabled={processing}>
                        Login
                    </PrimaryButton>
                </div>
            </form>
        </GuestLayout>
    );
}
