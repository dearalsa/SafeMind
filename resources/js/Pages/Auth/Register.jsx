import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Register" />

             <h1 className="text-2xl font-aclonica text-center text-gray-800 mb-6 mt-4">
                Create Your Account
            </h1>

            <form onSubmit={submit}>
                <div className="font-fredoka">
                    <InputLabel htmlFor="name" value="Nama" />

                    <TextInput
                        id="name"
                        name="name"
                        placeholder="Masukkan nama"
                        value={data.name}
                        className="w-full border-0 border-b border-black bg-transparent placeholder-gray-500 text-gray-800 rounded-none shadow-none focus:outline-none focus:ring-0 focus:border-black focus:shadow-none transition-none"
                        autoComplete="name"
                        isFocused={true}
                        onChange={(e) => setData('name', e.target.value)}
                        required
                    />

                    <InputError message={errors.name} className="mt-2" />
                </div>

                <div className="mt-4 font-fredoka">
                    <InputLabel htmlFor="email" value="Email" />

                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        placeholder="Masukkan email"
                        value={data.email}
                        className="w-full border-0 border-b border-black bg-transparent placeholder-gray-500 text-gray-800 rounded-none shadow-none focus:outline-none focus:ring-0 focus:border-black focus:shadow-none transition-none"
                        autoComplete="username"
                        onChange={(e) => setData('email', e.target.value)}
                        required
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
                        autoComplete="new-password"
                        onChange={(e) => setData('password', e.target.value)}
                        required
                    />

                    <InputError message={errors.password} className="mt-2" />
                </div>

                <div className="mt-4 font-fredoka">
                    <InputLabel
                        htmlFor="password_confirmation"
                        value="Confirm Password"
                    />

                    <TextInput
                        id="password_confirmation"
                        type="password"
                        placeholder="Confirm password"
                        name="password_confirmation"
                        value={data.password_confirmation}
                        className="w-full border-0 border-b border-black bg-transparent placeholder-gray-500 text-gray-800 rounded-none shadow-none focus:outline-none focus:ring-0 focus:border-black focus:shadow-none transition-none"
                        autoComplete="new-password"
                        onChange={(e) =>
                            setData('password_confirmation', e.target.value)
                        }
                        required
                    />

                    <InputError
                        message={errors.password_confirmation}
                        className="mt-2"
                    />
                </div>

                <div className="mt-4 flex items-center justify-end font-fredoka">
                    <Link
                        href={route('login')}
                        className="rounded-md underline text-gray-800 focus:outline-none focus:ring-offset-2"
                    >
                        Already registered?
                    </Link>

                    <PrimaryButton className="ms-4" disabled={processing}>
                        Register
                    </PrimaryButton>
                </div>
            </form>
        </GuestLayout>
    );
}
