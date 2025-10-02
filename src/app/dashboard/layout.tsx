import "@/app/globals.css";

import { Header } from "@/components/ui/header";
import { Operational } from "@/components/ui/header/operational";
import { Suspense } from "react";

export const metadata = {
    title: "Analitica | Dashboard",
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <Suspense>
            <Header className="md:px-4 lg:flex-row lg:justify-between" title="Painel Operacional">
                <Operational />
            </Header>
            {children}
        </Suspense>
    );
}
