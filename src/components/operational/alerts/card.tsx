import { ChevronRight } from "lucide-react";
import { Harvester, Tractor, Truck } from "@/assets/icons";

import { Alerts } from "@/utils/hooks/useRefetchAlerts";
import { formatValueToDisplay } from "@/utils/formatValueToDisplay";

type CardProps = Alerts;

const machineInfo = {
    harvester: {
        text: "Colhedora",
        icon: Harvester,
    },
    tractor: {
        text: "Trator",
        icon: Tractor,
    },
    truck: {
        text: "Caminhão",
        icon: Truck,
    },
};

/**
 * Card component for the equipment alert.
 * @param date - Date of the alert.
 * @param equipmentCode - Code of the equipment.
 * @param equipmentType - Type of the equipment.
 * @param title - Title of the alert.
 * @param type - Type of the alert.
 * @param unit - Unit of the value.
 * @param value - Alert value of the equipment.
 */
export const Card = ({ date, equipmentCode, equipmentType, title, type, unit, value }: CardProps) => {
    const { text: machine_text, icon: Icon } = machineInfo[equipmentType];

    const code_text = `${machine_text}: ${equipmentCode}`;

    const haveIndicator = type === "danger";

    const formattedValue = formatValueToDisplay({ value, suffix: unit, precision: 2 });

    return (
        <div
            className="
                group
                flex
                h-full
                w-full
                cursor-pointer
                items-center
                justify-between
                gap-4
                border-b
                border-custom-gray-400
                p-4
                transition-all
                duration-300
                ease-in-out
                last:border-transparent
                hover:bg-custom-gray-200
            "
        >
            {/* Card Icon */}
            <div className="relative flex h-9 w-9 flex-none items-center justify-center rounded-full bg-custom-red/10">
                <Icon pathClassName="fill-custom-red" svgClassName="h-6 w-6" />
            </div>

            {/* Card Title */}
            <div className="flex h-9 w-full flex-col items-start gap-1">
                <div className="flex items-center gap-2">
                    {haveIndicator && <div className="h-[6px] w-[6px] flex-none rounded-full bg-custom-red" />}
                    <h1
                        title={title}
                        className={`
                            text-xs
                            ${haveIndicator ? "font-bold" : "font-normal"}
                            line-clamp-1
                            text-custom-blue-900
                        `}
                    >
                        {title}
                    </h1>
                </div>
                <p className="text-[0.625rem] font-normal text-custom-gray-500">{code_text}</p>
            </div>

            {/* Card Details */}
            <div className="-mr-1 flex items-center gap-2 2xl:mr-0 2xl:gap-4">
                <h2 className="text-sm font-semibold text-custom-red">{formattedValue}</h2>
                <div className="flex h-9 w-px flex-none bg-custom-gray-400" />
                <h3 className="2xl:max-w-14 -ml-1 text-end text-[0.625rem] font-normal text-custom-gray-500 2xl:ml-0">
                    {date}
                </h3>
                <ChevronRight
                    className="
                        invisible
                        h-5
                        w-5
                        text-custom-gray-500
                        transition-transform
                        duration-300
                        ease-in-out
                        group-hover:visible
                        2xl:group-hover:translate-x-0.5
                    "
                />
            </div>
        </div>
    );
};
