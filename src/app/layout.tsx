import "./globals.css";

import { Montserrat } from "next/font/google";

import { Providers } from "./providers";
import { Toaster } from "@/components/ui/toaster";

const montserrat = Montserrat({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-montserrat",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body
                className={`
                    ${montserrat.variable}
                    relative
                    flex
                    min-h-screen
                    w-full
                    max-w-[100vw]
                    flex-col
                    items-start
                    justify-start
                    gap-4
                    overflow-x-hidden
                    bg-custom-gray-300
                    p-4
                    font-sans
                    scrollbar-thin
                    scrollbar-thumb-custom-gray-500/40
                    scrollbar-thumb-rounded-full
                `}
            >
                <Providers>
                    {children}
                    <Toaster />
                </Providers>
            </body>
        </html>
    );
}
