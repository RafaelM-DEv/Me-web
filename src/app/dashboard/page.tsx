import { Alerts } from "@/components/operational/alerts";
import { Efficiency } from "@/components/operational/efficiency";
import { Performance } from "@/components/operational/performance";
import { Consumption } from "@/components/operational/consumption";
import { OnlineEquipments } from "@/components/operational/onlineEquipments";
import { AvailabilityAndMaintenance } from "@/components/operational/AvailabilityAndMaintenance";
import { Suspense } from "react";

export default function Dashboard() {
    return (
        <Suspense>
            <main
                data-testid="home"
                className="
                flex
                h-full
                min-h-screen
                w-full
                flex-col
                items-start
                justify-between
                gap-4
                self-end
                xl:flex-row
            "
            >
                {/* Left Panel*/}
                <div className="flex h-full w-full flex-col items-start justify-between gap-4 rounded-2xl lg:h-[1060px]">
                    <div className="flex h-full w-full flex-col items-center justify-between gap-4 lg:flex-row">
                        <Performance />
                        <AvailabilityAndMaintenance />
                    </div>
                    <Efficiency />
                </div>

                {/* Right Panel*/}
                <div
                    className="
                    flex
                    h-full
                    w-full
                    flex-col
                    items-start
                    justify-between
                    gap-4
                    rounded-2xl
                    md:h-full
                    xl:h-[1060px]
                    xl:max-w-[420px]
                    xl:flex-col
                    2xl:max-w-[460px]
                    massive:max-w-[480px]
                "
                >
                    <OnlineEquipments />
                    <div className="flex h-full w-full flex-col items-start gap-4 md:items-center lg:flex-row xl:flex-col">
                        <Alerts />
                        <Consumption />
                    </div>
                </div>
            </main>
        </Suspense>
    );
}
