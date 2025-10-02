import { useCallback } from "react";
import { usePathname, useSearchParams, useRouter } from "next/navigation";

import { EquipmentType, IconProps } from "@/utils/types";
import { createQueryString } from "@/utils/createQueryString";

import { deleteEquipment } from "../delete-equipment";

import { Switch } from "@/components/ui/switch";

export interface EquipmentSwitchProps {
    type: EquipmentType;
    isChecked: boolean;
    icon: React.FC<IconProps>;
}

/**
 * Switch component for the equipments filters.
 * @param icon - Icon of the equipment.
 * @param isChecked - If the equipment filter is active.
 * @param type - Type of the equipment.
 */
export const EquipmentSwitch = ({ icon: Icon, isChecked, type }: EquipmentSwitchProps) => {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const equipments_alert = searchParams.get("equipments_alert") || "all";

    const handleButtonClick = useCallback(
        (value: boolean) => {
            if (value) {
                const params = createQueryString(searchParams, "equipments_alert", equipments_alert.concat("," + type));
                router.push(pathname + "?" + params);
            } else {
                deleteEquipment({ equipments_alert, searchParams, router, pathname, type });
            }
        },
        [searchParams],
    );

    return (
        <div
            className={`
                flex
                h-9
                items-center
                gap-2
                rounded-full
                border
                p-3
                ${isChecked ? "bg-custom-blue-500/10" : "transparent"}
                ${isChecked ? "border-custom-blue-500/10" : "border-custom-gray-400"}
            `}
        >
            <Switch checked={isChecked} onCheckedChange={(value) => handleButtonClick(value)} />
            <Icon
                pathClassName={`${isChecked ? "fill-custom-blue-500" : "fill-custom-gray-400"}`}
                svgClassName="h-5 w-5"
            />
        </div>
    );
};
