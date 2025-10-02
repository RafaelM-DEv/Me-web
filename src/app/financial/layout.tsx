import "@/app/globals.css";

import { Header } from "@/components/ui/header";

export const metadata = {
    title: "Analitica | Financeiro",
};

export default function FinancialLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <Header className="md:px-4 lg:flex-row lg:justify-between" title="Painel Financeiro" />
            {children}
        </>
    );
}
