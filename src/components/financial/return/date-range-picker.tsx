"use client";

import { useState } from "react";
import { ReadonlyURLSearchParams, usePathname, useRouter, useSearchParams } from "next/navigation";

import { CalendarIcon } from "lucide-react";

import { ptBR } from "date-fns/locale";
import { DateRange } from "react-day-picker";
import { differenceInDays, format } from "date-fns";

import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

/**
 * Function that will return the default dates to be displayed in the date range picker.
 * @param searchParams - URL search params
 */
const getDefaultDates = (searchParams: ReadonlyURLSearchParams) => {
    const from = searchParams.get("from");
    const to = searchParams.get("to");

    // const now = new Date();
    // now.setDate(now.getDate() - 1);
    // const thirtyDaysAgo = new Date();
    // thirtyDaysAgo.setDate(now.getDate() - 30);

    //TODO: Remover prefix de data
    const now = new Date("2023-10-31 15:00:00");
    const thirtyDaysAgo = new Date("2023-10-01 15:00:00");

    const start = from ? new Date(from + "T00:00") : thirtyDaysAgo;
    const end = to ? new Date(to + "T00:00") : now;

    return { start, end };
};

/**
 * Hook that will be used to set the selected date range in the URL search params.
 * @param searchParams - URL search params
 * @param date - Selected date range
 */
const useHandleSetParams = (searchParams: ReadonlyURLSearchParams) => {
    const router = useRouter();
    const pathname = usePathname();

    const handleSetParams = (date: DateRange | undefined) => {
        if (!date?.from || !date?.to) return;

        const newSearchParams = new URLSearchParams(searchParams);
        newSearchParams.set("from", format(date?.from ?? new Date(), "yyyy-MM-dd"));
        newSearchParams.set("to", format(date?.to ?? new Date(), "yyyy-MM-dd"));

        router.push(`${pathname}?${newSearchParams.toString()}`, { scroll: false });
    };

    return handleSetParams;
};

/**
 * Date range picker component that will be used to select the date range to be displayed in the chart.
 */
export const DateRangePicker = () => {
    const searchParams = useSearchParams();

    const { start, end } = getDefaultDates(searchParams);

    const [defaultDates] = useState({ start, end });

    const [date, setDate] = useState<DateRange | undefined>({
        from: defaultDates.start,
        to: defaultDates.end,
    });

    const displayDays = date?.from && date?.to ? differenceInDays(date.to, date.from) : 0;

    const handleSetParams = useHandleSetParams(searchParams);

    const handleDateChange = (newDate: DateRange | undefined) => {
        setDate(newDate);

        if (
            date?.from?.getTime() !== defaultDates.start.getTime() ||
            date?.to?.getTime() !== defaultDates.end.getTime()
        ) {
            handleSetParams(newDate);
        }
    };

    return (
        <div className="flex flex-col items-center gap-4 md:flex-row">
            <Popover>
                <PopoverTrigger asChild onClick={() => setDate(undefined)}>
                    <button
                        className="
                            flex
                            h-10
                            w-auto
                            items-center
                            justify-center
                            gap-3
                            whitespace-nowrap
                            rounded-lg
                            border
                            border-custom-gray-400
                            bg-custom-gray-300
                            px-3
                            py-2
                            text-left
                            text-sm
                            font-normal
                            text-custom-gray-500
                            ring-offset-white
                            transition-colors
                            hover:border-black
                            focus-visible:outline-none focus-visible:ring-2
                            focus-visible:ring-neutral-950
                        "
                    >
                        <CalendarIcon className="h-4 w-4 text-custom-gray-500" />
                        {date?.from ? (
                            date.to ? (
                                <>
                                    {format(date.from, "dd/MM/yyyy")} - {format(date.to, "dd/MM/yyyy")}
                                </>
                            ) : (
                                format(date.from, "dd/MM/yyyy")
                            )
                        ) : (
                            <span>Escolha uma data</span>
                        )}
                    </button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                        initialFocus
                        mode="range"
                        defaultMonth={start}
                        selected={date}
                        onSelect={handleDateChange}
                        numberOfMonths={2}
                        locale={ptBR}
                        max={31}
                        toDate={new Date(new Date().setDate(new Date().getDate() - 1))} // The limit to select is one day before today
                    />
                </PopoverContent>
            </Popover>
            <div className="flex items-center gap-4">
                <h1 className="text-sm font-normal text-custom-blue-700">Data de exibição</h1>
                <span className="text-sm font-normal text-custom-gray-500">{displayDays} dias</span>
            </div>
        </div>
    );
};
