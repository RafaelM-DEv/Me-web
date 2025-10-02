"use client";

import { useMemo, useState } from "react";
// import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { Calendar as CalendarIcon } from "lucide-react";

import { format } from "date-fns";

// import { createQueryString } from "@/utils/createQueryString";

import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

/**
 * Date picker component for selecting a date to display the data.
 */
export const DatePicker = () => {
    const [date, setDate] = useState<Date | undefined>();
    const [isOpen, setIsOpen] = useState(false);

    // const router = useRouter();
    // const pathname = usePathname();
    // const searchParams = useSearchParams();
    //TODO: remover prefix de data
    const formattedDate = useMemo(() => format(date || new Date("2023-10-10 15:00:00"), "dd/MM/yyyy"), [date]);

    // const handleButtonClick = useCallback(() => {
    //     const params = createQueryString(searchParams, "date", formattedDate);

    //     router.push(pathname + "?" + params);
    // }, [formattedDate]);

    return (
        <>
            <Popover open={isOpen} onOpenChange={() => setIsOpen((isOpen) => !isOpen)}>
                <PopoverTrigger asChild disabled>
                    <button
                        className="
                            flex
                            h-10
                            w-40
                            items-center
                            justify-center
                            gap-3
                            whitespace-nowrap
                            rounded-lg
                            border
                            border-custom-gray-500
                            bg-transparent
                            px-3
                            py-2
                            text-left
                            text-sm
                            font-normal
                            text-custom-blue-700
                            ring-offset-white
                            transition-colors
                            hover:border-black
                            focus-visible:outline-none focus-visible:ring-2
                            focus-visible:ring-neutral-950
                            xl:w-auto
                        "
                        disabled
                    >
                        <CalendarIcon className="h-4 w-4 text-custom-gray-500" />
                        {formattedDate}
                    </button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={(date) => {
                            setDate(date);
                            setIsOpen(false);
                        }}
                    />
                </PopoverContent>
            </Popover>

            {/*
            Commented out because the button is not functional yet.
            <button
                className="
                    flex
                    items-center
                    justify-center
                    rounded-lg
                    bg-custom-blue-500
                    p-3
                    transition-all
                    duration-300
                    ease-in-out
                    hover:bg-[#009BF2]
                    disabled:cursor-not-allowed
                    disabled:opacity-30
                    disabled:hover:bg-custom-blue-500
                "
                onClick={handleButtonClick}
                disabled
            >
                <Search className="h-4 w-4 text-white" />
            </button> */}
        </>
    );
};
