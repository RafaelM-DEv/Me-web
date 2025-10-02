"use client";

import { Harvester, Tractor, Truck } from "@/assets/icons";

import { EquipmentType, IconProps } from "@/utils/types";
import { useSearchParams } from "next/navigation";

type Equipments = {
    [key in EquipmentType]: {
        label: string;
        icon: React.FC<IconProps>;
    };
};

interface EquipmentProps {
    total: number;
}

const equipmentsMap: Equipments = {
    harvester: { icon: Harvester, label: "Colhedora" },
    tractor: { icon: Tractor, label: "Trator" },
    truck: { icon: Truck, label: "Caminhão" },
};

export const Equipment = ({ total }: EquipmentProps) => {
    const searchParams = useSearchParams();

    const equipment_type = searchParams.get("equipment_type") || "harvester";

    const equipment = equipmentsMap[equipment_type as EquipmentType];

    return (
        <div
            className="
                flex
                h-[123px]
                w-full
                flex-col
                items-start
                justify-center
                gap-3
                rounded-2xl
                bg-custom-red/10
                p-3
                xs:max-w-[calc(50%-8px)]
            "
        >
            <div className="flex flex-col items-start gap-1 leading-tight text-custom-gray-700">
                <h1 className="text-xs font-semibold">{equipment.label}</h1>
                <h2 className="text-[0.6875rem] font-normal">Manutenção no dia</h2>
            </div>
            <div className="flex h-full w-full items-center justify-center gap-3 p-2">
                <equipment.icon svgClassName="h-6 w-6" pathClassName="fill-custom-red" />
                <h3 className="text-lg font-bold text-custom-blue-900">{total}</h3>
            </div>
        </div>
    );
};
