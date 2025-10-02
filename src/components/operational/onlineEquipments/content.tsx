"use client";

import { useSearchParams } from "next/navigation";

import { Harvester, Tractor, Truck } from "@/assets/icons";

import { useGetData } from "@/utils/hooks/useGetData";

import { Skeleton } from "../../ui/skeleton";
import { TabButton, TabButtonProps } from "./tab-button";

interface OnlineEquipmentsData {
    totalHarvester: number;
    totalTractor: number;
    totalTruck: number;
}

/**
 * Content of the online equipments component.
 */
export const Content = () => {
    const { data, isLoading } = useGetData<OnlineEquipmentsData>({
        url: "/analytics/onlineEquipments",
        refetchInterval: 15 * 1000,
    });

    const searchParams = useSearchParams();

    const equipment_type = searchParams.get("equipment_type") || "harvester";

    const tabs: TabButtonProps[] = [
        {
            type: "harvester",
            icon: Harvester,
            value: data?.totalHarvester || 0,
        },
        {
            type: "tractor",
            icon: Tractor,
            value: data?.totalTractor || 0,
        },
        {
            type: "truck",
            icon: Truck,
            value: data?.totalTruck || 0,
        },
    ];

    return (
        <div className="flex w-full flex-col items-center justify-between gap-3 sm:flex-row sm:gap-6 xl:gap-0">
            {!isLoading
                ? tabs.map((tab, index) => <TabButton key={index} {...tab} isActive={equipment_type === tab.type} />)
                : [0, 1, 2].map((_, index) => <Skeleton key={index} className="h-9 w-[93px] rounded-full" />)}
        </div>
    );
};
