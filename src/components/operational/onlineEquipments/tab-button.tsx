import { Online } from "@/assets/icons";

import { EquipmentType, IconProps } from "@/utils/types";

export interface TabButtonProps {
    type: EquipmentType;
    icon: React.FC<IconProps>;
    isActive?: boolean;
    value: number;
}

/**
 * Tab button component that displays the equipment type and the total of equipments online.
 * @param icon - Icon of the tab button.
 * @param isActive - Whether the tab button is active.
 * @param value - Value of the tab button.
 */
export const TabButton = ({ icon: Icon, isActive = false, value }: TabButtonProps) => {
    return (
        <button
            className={`
                ${isActive ? "bg-custom-blue-500" : "bg-custom-gray-300"}
                ${isActive ? "text-white" : "text-custom-blue-700"}
                flex
                h-9
                w-full
                items-center
                justify-center
                gap-3
                rounded-full
                px-3
                font-normal
                disabled:cursor-not-allowed
                disabled:opacity-50
                xl:w-auto
            `}
        >
            <Icon pathClassName={`${isActive ? "fill-white" : "fill-custom-blue-700"}`} svgClassName="h-5 w-5" />
            <Online pathClassName={`${isActive ? "fill-white" : "fill-[#00B16B]"}`} svgClassName="h-3 w-3" />
            <span className="text-sm font-bold">{value}</span>
        </button>
    );
};
