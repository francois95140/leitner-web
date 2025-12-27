"use client";

import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const router = useRouter();

    const handleLogin = () => {
        localStorage.setItem('token', 'leitner-web-client');
        router.push('/');
    };

    return (
        <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl w-full max-w-md text-center">
                <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Welcome Back</h1>
                <p className="text-gray-600 dark:text-gray-300 mb-8">
                    Please sign in to access your Leitner System dashboard.
                </p>

                <button
                    onClick={handleLogin}
                    className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition shadow-lg transform hover:scale-[1.02]"
                >
                    Sign In
                </button>
            </div>
        </main>
    );
}
