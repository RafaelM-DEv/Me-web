"use client";

import { CurrentDay as CurrentDayType, FinancialData, useGetFinancialData } from "@/utils/hooks/useGetFinancialData";

import { Chart } from "./chart";
import { Skeleton } from "@/components/ui/skeleton";
import { Container } from "@/components/ui/container";
import { DateRangePicker } from "./date-range-picker";
import { CurrentDay, CurrentDayProps } from "./current-day";

import ReturnIcon from "@/assets/return.svg";

export type Category = "consumption" | "idleness" | "operationalStops" | "maintenanceTime" | "transshipment";

/**
 * Map that contains the colors for each category
 */
export const colorsMap: { [key in Category]: string } = {
    consumption: "#E5BE00",
    idleness: "#8F8CB5",
    operationalStops: "#1c899e",
    maintenanceTime: "#EF4C51",
    transshipment: "#00B16B",
};

/**
 * Function that will handle the current day data to be displayed in the component.
 * @param currentDay - Current day data
 */
const handleCurrentDay = (currentDay: CurrentDayType) => {
    const handledCurrentDay: CurrentDayProps[] = [];

    Object.entries(currentDay).map(([key, value]) => {
        handledCurrentDay.push({
            color: colorsMap[key as Category],
            label: value.label,
            value: value.value,
            goal: value.goal,
            category: key as Category,
        });
    });

    return handledCurrentDay;
};

/**
 * Section that contains the return by category data.
 */
export const Return = () => {
    const { data = {} as FinancialData, isLoading } = useGetFinancialData(true);

    const returnData = data.return || ({} as FinancialData["return"]);

    const { total, chart, currentDay } = returnData;

    if (isLoading) {
        return <Skeleton className="h-full w-full flex-none xl:h-[691px] xl:w-[37%] massive:w-3/5" />;
    }

    const handledCurrentDay = handleCurrentDay(currentDay);

    return (
        <Container
            title="Retorno por categoria monitorada"
            description="Valores em R$/h"
            icon={ReturnIcon}
            testId="return"
            additionalContent={
                <span className="flex items-center justify-center rounded-full bg-custom-green px-2 py-1.5 text-base font-bold leading-tight text-white">
                    {`R$ ${total.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                </span>
            }
            className="h-full w-full xl:h-[691px] xl:w-3/5"
        >
            <DateRangePicker />

            {chart.length > 0 ? (
                <Chart data={chart} />
            ) : (
                <div className="flex h-full w-full items-center justify-center rounded-2xl border border-custom-gray-300">
                    <span className="text-base font-normal text-custom-gray-500">Sem dados para o gráfico</span>
                </div>
            )}

            <div className="flex w-full flex-col items-end gap-4 px-2">
                <h1 className="text-[0.625rem] font-normal leading-none text-custom-gray-500">Valores em (R$/h)</h1>

                <div className="h-px w-full flex-none bg-custom-gray-300" />

                <div className="flex w-full flex-col items-center justify-center gap-4">
                    {handledCurrentDay.map((currentDay, index) => (
                        <CurrentDay key={index} {...currentDay} />
                    ))}
                </div>
            </div>
        </Container>
    );
};
