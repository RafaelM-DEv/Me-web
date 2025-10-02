"use client";

import { useSearchParams } from "next/navigation";

import { Button, ButtonProps } from "./button";

import { Truck } from "@/assets/icons/truck";
import { Tractor } from "@/assets/icons/tractor";
import { Harvester } from "@/assets/icons/harvester";

const equipments: ButtonProps[] = [
    {
        label: "Colhedoras",
        icon: Harvester,
        equipment_type: "harvester",
    },
    {
        label: "Tratores",
        equipment_type: "tractor",
        icon: Tractor,
    },
    {
        label: "Caminhões",
        equipment_type: "truck",
        icon: Truck,
    },
];

interface Props {
    disabled: boolean;
}

/**
 * Component that displays the equipment that the page's content will display.
 */
export const EquipmentInformation = ({ disabled }: Props) => {
    const searchParams = useSearchParams();

    const equipment_type = searchParams.get("equipment_type") || "harvester";

    return (
        <div className="flex w-full items-center gap-2 md:w-auto">
            {equipments.map((equipment, index) => (
                <Button
                    key={index}
                    {...equipment}
                    isActive={equipment_type === equipment.equipment_type}
                    disabled={disabled}
                />
            ))}
        </div>
    );
};
