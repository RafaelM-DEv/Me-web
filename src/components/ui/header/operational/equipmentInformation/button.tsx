"use client";

import { useCallback } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { IconProps } from "@/utils/types";
import { createQueryString } from "@/utils/createQueryString";

export interface ButtonProps {
    label: "Colhedoras" | "Tratores" | "Caminhões";
    equipment_type: "harvester" | "tractor" | "truck";
    icon: React.FC<IconProps>;
    isActive?: boolean;
    disabled?: boolean;
}

/**
 * Button component for the equipment information.
 * @param icon - Icon of the equipment.
 * @param label - Label of the equipment.
 * @param isActive - If the current equipment is active.
 * @param equipment_type - Type of the equipment.
 */
export const Button = ({ icon: Icon, label, isActive = false, equipment_type, disabled = true }: ButtonProps) => {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const handleButtonClick = useCallback(() => {
        const params = createQueryString(searchParams, "equipment_type", equipment_type);

        router.push(pathname + "?" + params);
    }, [equipment_type]);

    return (
        <button
            className={`
                ${isActive ? "bg-custom-blue-500" : "bg-white"}
                ${isActive ? "text-white" : "text-custom-gray-500"}
                flex
                h-9
                w-full
                items-center
                justify-center
                gap-2
                rounded-full
                px-3
                font-normal
                disabled:cursor-not-allowed
                disabled:opacity-50
                md:w-24
                xl:w-full
            `}
            onClick={handleButtonClick}
            disabled={disabled}
        >
            <Icon pathClassName={`${isActive ? "fill-white" : "fill-custom-gray-500"}`} svgClassName="h-5 w-5" />
            <span className="hidden text-sm xl:flex">{label}</span>
        </button>
    );
};
