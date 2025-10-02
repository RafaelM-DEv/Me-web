import { useSearchParams } from "next/navigation";

import { EquipmentType } from "@/utils/types";

import { Skeleton } from "@/components/ui/skeleton";
import { TabButton } from "@/components/operational/onlineEquipments/tab-button";

import { Harvester, Tractor, Truck } from "@/assets/icons";

interface OnlineEquipmentProps {
    isLoading: boolean;
    total: number;
}

export const OnlineEquipments = ({ isLoading, total }: OnlineEquipmentProps) => {
    const searchParams = useSearchParams();

    const equipment_type = (searchParams.get("equipment_type") || "harvester") as EquipmentType;

    const tabs = {
        harvester: {
            icon: Harvester,
        },

        tractor: {
            icon: Tractor,
        },
        truck: {
            icon: Truck,
        },
    };

    return (
        <div>
            <div className="flex w-full flex-col items-center justify-between gap-6 md:flex-row md:gap-0">
                {!isLoading ? (
                    <TabButton type={equipment_type} value={total} icon={tabs[equipment_type].icon} />
                ) : (
                    <Skeleton className="h-9 w-[93px] rounded-full" />
                )}
            </div>
        </div>
    );
};
