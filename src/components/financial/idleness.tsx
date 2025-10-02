"use client";

import { FinancialData, useGetFinancialData } from "@/utils/hooks/useGetFinancialData";

import { Container } from "./container";

import IdlenessIcon from "@/assets/idleness.svg";

/**
 * Section that contains the idleness data.
 */
export const Idleness = () => {
    const { data = {} as FinancialData, isLoading } = useGetFinancialData();

    const idleness = data.idleness || ({} as FinancialData["idleness"]);

    const { roiValue, currentGoalValue, goal, recovery, reduction, reductionControl } = idleness;

    return (
        <Container
            title="Ociosidade"
            description="Valores em horas dia/máquina"
            icon={IdlenessIcon}
            testId="idleness"
            isLoading={isLoading}
            roiValue={roiValue}
            currentGoalValue={currentGoalValue}
            goal={goal}
            recovery={recovery}
            reduction={reduction}
            reductionControl={reductionControl}
        />
    );
};
