import {
    Roi,
    Return,
    Idleness,
    Consumption,
    Transshipment,
    MaintenanceTime,
    OperationalStops,
} from "@/components/financial";
import { Suspense } from "react";

export default function Financial() {
    return (
        <>
            <main
                data-testid="financial"
                className="
                    flex
                    h-full
                    min-h-screen
                    w-full
                    flex-col
                    items-start
                    justify-between
                    gap-6
                    self-end
                "
            >
                <Suspense>
                    <Roi />
                    <section className="flex h-full w-full flex-1 flex-col items-center justify-between gap-4 self-end xl:flex-row">
                        <Return />
                        <section className="flex h-full w-full flex-col gap-4 rounded-2xl bg-custom-gray-500/10 p-4">
                            <div className="flex h-full w-full flex-col items-center justify-between gap-4 lg:flex-row">
                                <Idleness />
                                <MaintenanceTime />
                            </div>
                            <div className="flex h-full w-full flex-col items-center justify-between gap-4 lg:flex-row">
                                <OperationalStops />
                                <Transshipment />
                            </div>
                            <Consumption />
                        </section>
                    </section>
                </Suspense>
            </main>
        </>
    );
}
