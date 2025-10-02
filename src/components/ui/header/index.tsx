import { ReactNode } from "react";

import { cn } from "@/utils/cn";

interface HeaderProps {
    title: string;
    children?: ReactNode;
    className?: string;
}

/**
 * Header component for the dashboard.
 */
export const Header = ({ children, title, className }: HeaderProps) => {
    return (
        <header className={cn("flex w-full flex-col items-center justify-between gap-6 rounded-2xl py-2", className)}>
            <h1 className="flex-none text-lg font-bold text-custom-blue-900">{title}</h1>
            {children}
        </header>
    );
};
