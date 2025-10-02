"use client";

import { useMemo } from "react";

import { useGetData } from "@/utils/hooks/useGetData";
import { getControlColor } from "@/utils/getControlColor";
import { formatValueToDisplay } from "@/utils/formatValueToDisplay";
import { useResetAnimation } from "@/utils/hooks/useResetAnimation";

import { Skeleton } from "../../ui/skeleton";
import { CardWrapper } from "../../ui/card-wrapper";
import { CircularProgress } from "./circular-progress";

interface EfficiencyData {
    hourmeter: {
        totalHourMeter: number;
        averageHourMeter: number;
        control: number;
    };
    elevator: {
        totalElevator: number;
        averageElevator: number;
        control: number;
    };
    automaticPilot: {
        totalAutomaticPilot: number;
        averageAutomaticPilot: number;
        control: number;
    };
    operationalEffectiveness: {
        total: number;
        control: number;
    };
}

interface FormattedEfficiencyData {
    title: string;
    total: string;
    average: string;
    control: string;
    goal: number;
}

/**
 * Format the efficiency data to display.
 * @param efficiencyData - Efficiency data returned from API.
 */
const formatEfficiencyData = (
    efficiencyData: Omit<EfficiencyData, "operationalEffectiveness">, // Remove the operationalEffectiveness because it will be displayed differently.
): FormattedEfficiencyData[] => {
    const { hourmeter, elevator, automaticPilot } = efficiencyData;

    return [
        {
            title: "Hora Motor",
            total: formatValueToDisplay({ value: hourmeter?.totalHourMeter }),
            average: formatValueToDisplay({ value: hourmeter?.averageHourMeter }),
            control: formatValueToDisplay({ value: hourmeter?.control, showSignal: true }),
            goal: 18,
        },
        {
            title: "Hora Elevador",
            total: formatValueToDisplay({ value: elevator?.totalElevator }),
            average: formatValueToDisplay({ value: elevator?.averageElevator }),
            control: formatValueToDisplay({ value: elevator?.control, showSignal: true }),
            goal: 12,
        },
        {
            title: "Hora P. Automático",
            total: formatValueToDisplay({ value: automaticPilot?.totalAutomaticPilot }),
            average: formatValueToDisplay({ value: automaticPilot?.averageAutomaticPilot }),
            control: formatValueToDisplay({ value: automaticPilot?.control, showSignal: true }),
            goal: 9.6,
        },
    ];
};

/**
 * Content that will be displayed in the efficiency card.
 */
export const Content = () => {
    const {
        data: efficiencyData = {} as EfficiencyData,
        isLoading,
        isRefetching,
    } = useGetData<EfficiencyData>({ url: "/efficiency", refetchInterval: 25 * 1000 });

    const resetAnimation = useResetAnimation(isRefetching);

    const { automaticPilot, elevator, hourmeter, operationalEffectiveness } = efficiencyData;

    const formattedEfficiencyData = useMemo(
        () => formatEfficiencyData({ hourmeter, elevator, automaticPilot }),
        [hourmeter, elevator, automaticPilot],
    );

    const formattedOperationalEffectivenessValue = useMemo(
        () =>
            formatValueToDisplay({
                value: operationalEffectiveness?.control,
                suffix: "%",
                showSignal: true,
            }),
        [operationalEffectiveness?.control],
    );

    return (
        <>
            {formattedEfficiencyData.map((data, index) => (
                <CardWrapper key={index} title={data.title}>
                    {/* Total Data */}
                    <div className="flex h-full w-full flex-col items-center justify-center gap-1 pt-4 md:pt-2 lg:pt-0">
                        {!isLoading ? (
                            <>
                                <h2 className="text-[1.375rem] font-bold leading-tight text-custom-blue-900">
                                    {data.total}
                                </h2>
                                <p className="text-xs font-normal leading-tight text-custom-gray-500">Total</p>
                            </>
                        ) : (
                            <Skeleton className="h-10 w-28 rounded-md" />
                        )}
                    </div>

                    <div className="flex h-full w-full items-center justify-between gap-2 pb-2">
                        {/* Average Data */}
                        <div className="flex h-full w-full flex-col items-center justify-end gap-1">
                            {!isLoading ? (
                                <>
                                    <p className="text-[0.625rem] font-medium leading-tight tracking-tight text-custom-gray-700">
                                        Por equipamento
                                    </p>
                                    <h2 className="text-sm font-semibold leading-tight text-custom-blue-900">
                                        {data.average}
                                    </h2>
                                    <span className="text-[0.625rem] font-normal text-custom-gray-500">{`Meta - ${data.goal
                                        .toString()
                                        .replace(".", ",")}h`}</span>
                                </>
                            ) : (
                                <Skeleton className="h-8 w-20 rounded-md" />
                            )}
                        </div>

                        {/* Control Data */}
                        <div className="flex h-full w-full flex-col items-center justify-end gap-1">
                            {!isLoading ? (
                                <>
                                    <h2
                                        className={`
                                        text-sm
                                        font-semibold
                                        leading-tight
                                        ${getControlColor(data.control, "text-custom-blue-900")}
                                    `}
                                    >
                                        {data.control}
                                    </h2>
                                    <p className="text-xs font-normal leading-tight tracking-tighter text-custom-gray-500">
                                        Relação - Meta
                                    </p>
                                </>
                            ) : (
                                <Skeleton className="h-7 w-16 rounded-md" />
                            )}
                        </div>
                    </div>
                </CardWrapper>
            ))}

            <CardWrapper title="Efetividade operacional">
                <div className="flex h-full w-full flex-col items-center justify-between pt-2">
                    <CircularProgress
                        progress={operationalEffectiveness?.total}
                        isLoading={isLoading}
                        resetAnimation={resetAnimation || isLoading}
                    />

                    {/* Control Data */}
                    <div className="flex w-full items-center justify-center gap-2 py-2">
                        {!isLoading ? (
                            <>
                                <h2
                                    className={`
                                    text-sm
                                    font-semibold
                                    leading-tight
                                    ${getControlColor(formattedOperationalEffectivenessValue, "text-custom-blue-900")}
                                `}
                                >
                                    {formattedOperationalEffectivenessValue}
                                </h2>
                                <p className="text-xs font-normal leading-tight text-custom-gray-500">Relação - Meta</p>
                            </>
                        ) : (
                            <Skeleton className="h-4 w-28 rounded-md" />
                        )}
                    </div>
                </div>
            </CardWrapper>
        </>
    );
};
