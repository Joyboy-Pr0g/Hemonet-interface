'use client';

import { useTheme } from "@/_context/theme-provider";
import { MoonIcon, SunIcon } from "lucide-react";

export const ThemButton = () => {
    const { theme, toggleTheme } = useTheme();
    const buttonIcon = theme === 'light' ?
        <MoonIcon className="size-6 text-yellow-500 animate-spinner" /> :
        <SunIcon className="size-6 text-yellow-600 animate-spinner" />;
    return (
        <button
            onClick={toggleTheme}
            className="size-12 fixed top-1/2 right-2 bg-zinc-950/80 dark:bg-zinc-50 backdrop-blur-sm p-2 
            rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2
            focus-outline-none cursor-pointer flex items-center justify-center"
        >
            {buttonIcon}
        </button>
    );
};