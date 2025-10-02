"use client";

import { useMemo } from "react";

import { Data } from "@/utils/types";
import { useGetData } from "@/utils/hooks/useGetData";
import { formatValueToDisplay } from "@/utils/formatValueToDisplay";
import { useResetAnimation } from "@/utils/hooks/useResetAnimation";

import { Progress } from "./progress";
import { Skeleton } from "../../ui/skeleton";

interface ConsumptionData {
    averageConsumption: Data;
    totalConsumption: Data;
}

interface FormattedConsumptionData {
    title: string;
    description?: string;
    value: string;
    control?: string;
    progress: number;
    color?: string;
    className: string;
    goal?: number;
}

/**
 * Format the consumption data to display.
 * @param consumptionData - Consumption data returned from API.
 */
const formatConsumptionData = (consumptionData: ConsumptionData): FormattedConsumptionData[] => {
    const { averageConsumption, totalConsumption } = consumptionData;

    return [
        {
            title: "Consumo médio (L/h)",
            description: "Relação - Meta",
            value: formatValueToDisplay({ value: averageConsumption?.total, suffix: "L/h" }),
            control: formatValueToDisplay({ value: averageConsumption?.control, suffix: "%" }),
            progress: averageConsumption?.total,
            className: "w-32 xl:w-16",
            goal: 37,
        },
        {
            title: "Consumo total (L)",
            value: formatValueToDisplay({ value: totalConsumption?.total, suffix: "L" }),
            progress: totalConsumption?.total,
            className: "w-36 md:w-40 lg:w-44 xl:w-28 mt-8 xl:mt-0",
        },
    ];
};

/**
 * Content that will be displayed in the consumption card.
 */
export const Content = () => {
    const {
        data: consumptionData = {} as ConsumptionData,
        isLoading,
        isRefetching,
    } = useGetData<ConsumptionData>({ url: "/supplies", refetchInterval: 20 * 1000 });

    const resetAnimation = useResetAnimation(isRefetching);

    const formattedConsumptionData = useMemo(() => formatConsumptionData(consumptionData), [consumptionData]);

    const color = consumptionData?.averageConsumption?.control < 0 ? "#00B16B" : "#EF4C51";

    return formattedConsumptionData.map((data, index) => (
        <div
            key={index}
            className="flex h-full w-full flex-col items-center justify-center gap-20 md:p-2 xl:justify-between xl:gap-6"
        >
            {/* Title and Value */}
            <div className="flex w-full flex-col items-center gap-1">
                <h1 className="line-clamp-1 text-xs font-normal text-custom-gray-500" title={data.title}>
                    {data.title}
                </h1>
                {!isLoading ? (
                    <>
                        <h2 className="text-lg font-bold text-custom-blue-900">{data.value}</h2>
                        {data.goal && (
                            <span className="-mt-1 text-[0.625rem] font-normal text-custom-gray-500">{`Meta - ${data.goal}L/h`}</span>
                        )}
                    </>
                ) : (
                    <Skeleton className="h-9 w-20 rounded-md" />
                )}
            </div>

            <Progress {...data} resetAnimation={resetAnimation || isLoading} color={data.control ? color : "#E5BE00"} />

            <div className={`flex w-full flex-col items-center gap-1 ${data.control ? "visible" : "invisible"}`}>
                {!isLoading ? (
                    <h3 className="text-sm font-semibold" style={{ color }}>
                        {data.control}
                    </h3>
                ) : (
                    <Skeleton className="h-3 w-6 rounded-sm" />
                )}
                <p className="text-xs font-normal text-custom-gray-500">{data.description}</p>
            </div>
        </div>
    ));
};
