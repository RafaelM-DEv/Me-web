"use client";

import { FinancialData, useGetFinancialData } from "@/utils/hooks/useGetFinancialData";

import { Container } from "./container";

import OperationalStopsIcon from "@/assets/operational-stops.svg";

/**
 * Section that contains the operational stops data.
 */
export const OperationalStops = () => {
    const { data = {} as FinancialData, isLoading } = useGetFinancialData();

    const operationalStops = data.operationalStops || ({} as FinancialData["operationalStops"]);

    const { roiValue, currentGoalValue, goal, recovery, reduction, reductionControl } = operationalStops;

    return (
        <Container
            title="Paradas operacionais"
            description="Valores em horas dia/máquina"
            icon={OperationalStopsIcon}
            testId="operational-stops"
            roiValue={roiValue}
            currentGoalValue={currentGoalValue}
            goal={goal}
            recovery={recovery}
            reduction={reduction}
            reductionControl={reductionControl}
            isLoading={isLoading}
        />
    );
};
