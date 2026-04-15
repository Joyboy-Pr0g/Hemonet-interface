'use client';
import Link from "next/link";
const Error = () => {
    return (
        <div className="flex items-center justify-center bg-zinc-100 dark:bg-black min-h-screen p-4">
            <main className="max-w-3xl w-full min-h-screen flex flex-col 
      items-center justify-between shadow-card-blue dark:shadow-card-white py-32 px-16 card-lg bg-background dark:bg-black sm:items-start">
                <h1 className="text-3xl font-bold text-zinc-950 dark:text-zinc-50 leading-10 tracking-tight">Error 404 Page Not Found</h1>
                <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-8 tracking-tight">The page you are looking for does not exist.</p>
                <div className="flex items-center gap-4">
                    <Link href="/" className="bg-zinc-900 dark:bg-zinc-50 text-white dark:text-black px-4 py-2 rounded-lg">Go to Home</Link>
                    <Link href="/contact-us" className="bg-zinc-900 dark:bg-zinc-50 text-white dark:text-black px-4 py-2 rounded-lg">Contact Us</Link>
                    <Link href="/services" className="bg-zinc-900 dark:bg-zinc-50 text-white dark:text-black px-4 py-2 rounded-lg">Services</Link>
                </div>
            </main>
        </div>
    );
};

export default Error;