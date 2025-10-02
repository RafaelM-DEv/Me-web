"use client";

import { useMemo } from "react";

import { Trend } from "@/utils/types";
import { useGetData } from "@/utils/hooks/useGetData";
import { formatValueToDisplay } from "@/utils/formatValueToDisplay";
import { useResetAnimation } from "@/utils/hooks/useResetAnimation";

import { CardWrapper, CardWrapperProps } from "./card-wrapper";
import { Operation, OperationData } from "./operation";

interface PerformanceData {
    totalOperationalTime: number;
    percentageOperational: number;
    totalMaintenanceTime: number;
    percentageMaintenance: number;
    totalInterferencesTime: number;
    percentageInterference: number;
    totalTime: number;
    averageEngineIdle: number;
    percentageEngineIdle: number;
    totalEngineIdle: number;
    averageEngineIdleControl: number;
    percentageEngineIdleControl: number;
    totalEngineIdleControl: number;
    totalEngineIdleTrend: Trend[];
    averageEngineIdleTrend: Trend[];
    percentageEngineIdleTrend: Trend[];
    averageEngineIdleGoal: number;
    totalEngineIdleGoal: number;
    percentageEngineIdleGoal: number;
}

/**
 * Format the operation data to be displayed.
 * @param performanceData - Performance data.
 */
const formatOperationData = (performanceData: PerformanceData): OperationData[] => {
    return [
        {
            title: "Operação",
            description: "Tempo total de eventos produtivos.",
            color: "#00B16B", // green-500
            progress: performanceData?.percentageOperational,
            time: performanceData?.totalOperationalTime,
        },
        {
            title: "Improdutivo",
            description: "Tempo total de eventos improdutivos.",
            color: "#24C0DE", // blue-500,
            progress: performanceData?.percentageInterference,
            time: performanceData?.totalInterferencesTime,
        },
        {
            title: "Manutenção",
            description: "Tempo total de eventos de manutenção.",
            color: "#EF4C51", // red-500,
            progress: performanceData?.percentageMaintenance,
            time: performanceData?.totalMaintenanceTime,
        },
    ];
};

/**
 * Format the motor data to be displayed.
 * @param performanceData - Performance data.
 */
const formatMotorData = (performanceData: PerformanceData): CardWrapperProps[] => {
    return [
        {
            title: "Motor ocioso",
            description: "Por equipamento (h)",
            progress: formatValueToDisplay({ value: performanceData?.averageEngineIdle }),
            control: formatValueToDisplay({ value: performanceData?.averageEngineIdleControl }),
            trend: performanceData?.averageEngineIdleTrend,
            goal: performanceData.averageEngineIdleGoal,
        },
        {
            title: "Motor ocioso frota",
            description: "Total no período (h)",
            progress: formatValueToDisplay({ value: performanceData?.totalEngineIdle }),
            control: formatValueToDisplay({ value: performanceData?.totalEngineIdleControl }),
            trend: performanceData?.totalEngineIdleTrend,
            goal: performanceData.totalEngineIdleGoal,
        },
        {
            title: "Motor ocioso",
            description: "Por horas motor",
            progress: formatValueToDisplay({ value: performanceData?.percentageEngineIdle, suffix: "%" }),
            control: formatValueToDisplay({ value: performanceData?.percentageEngineIdleControl, suffix: "%" }),
            trend: performanceData?.percentageEngineIdleTrend,
            goal: performanceData.percentageEngineIdleGoal,
            isPercentage: true,
        },
    ];
};

/**
 * Content that will be displayed in the performance card.
 */
export const Content = () => {
    const {
        data: performanceData = {} as PerformanceData,
        isLoading,
        isRefetching,
    } = useGetData<PerformanceData>({ url: "/performance", refetchInterval: 25 * 1000 });

    const resetAnimation = useResetAnimation(isRefetching);

    const formattedOperationData = useMemo(() => formatOperationData(performanceData), [performanceData]);

    const formattedMotorData = useMemo(() => formatMotorData(performanceData), [performanceData]);

    return (
        <>
            <Operation
                operationData={formattedOperationData}
                total_time={performanceData?.totalTime}
                isLoading={isLoading}
                resetAnimation={resetAnimation || isLoading}
            />

            {formattedMotorData.map((motor, index) => (
                <CardWrapper
                    key={index}
                    {...motor}
                    isLoading={isLoading}
                    resetAnimation={resetAnimation || isLoading}
                />
            ))}
        </>
    );
};
