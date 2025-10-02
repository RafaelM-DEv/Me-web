import { Filter, X } from "lucide-react";

import { Sensor } from "@/utils/hooks/useRefetchAlerts";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

import { Content } from "./content";

export interface FiltersPopoverProps {
    sensors: Sensor[];
}

/**
 * Popover for the filters.
 * @param sensors - Sensors for the filters
 */
export const FiltersPopover = ({ sensors }: FiltersPopoverProps) => {
    return (
        <Popover>
            <PopoverTrigger asChild>
                <button
                    className="
                        group
                        z-20
                        flex
                        items-center
                        justify-center
                        rounded-lg
                        p-3
                        transition-all
                        duration-300
                        ease-in-out
                        data-[state=open]:bg-custom-blue-500
                        hover:bg-custom-blue-500/10
                        data-[state=open]:hover:bg-custom-blue-500
                        disabled:cursor-not-allowed
                        disabled:opacity-50
                        disabled:hover:bg-transparent
                    "
                >
                    <Filter className="flex h-[14px] w-[14px] fill-custom-blue-500 text-custom-blue-500 group-data-[state=open]:hidden" />
                    <X className="hidden h-[14px] w-[14px] text-white group-data-[state=open]:flex" />
                </button>
            </PopoverTrigger>

            <PopoverContent
                side="left"
                align="start"
                className="
                    align-start
                    -mr-10
                    flex
                    h-[480px]
                    w-full
                    flex-col
                    gap-2
                    rounded-lg
                    border
                    border-custom-gray-400
                    p-0
                    shadow-[0px_6px_12px_0px_rgba(5,4,18,0.20)]
                    md:mr-0
                    md:w-[402px]
                "
            >
                <Content sensors={sensors} />
            </PopoverContent>
        </Popover>
    );
};
