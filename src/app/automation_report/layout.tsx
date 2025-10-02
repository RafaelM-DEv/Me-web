import "@/app/globals.css";

import { Header } from "@/components/ui/header";
import { AutomationReportHeader } from "@/components/ui/header/automation-report/header";
import { Suspense } from "react";

export const metadata = {
    title: "Analitica | Resumo automação",
};

export default function ReportAutomationLayout({ children }: { children: React.ReactNode }) {
    return (
        <Suspense>
            <Header className="md:px-4 lg:flex-row lg:justify-between" title="Indicadores de produção">
                <AutomationReportHeader />
            </Header>
            {children}
        </Suspense>
    );
}
