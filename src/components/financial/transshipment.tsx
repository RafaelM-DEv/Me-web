"use client";

import { FinancialData, useGetFinancialData } from "@/utils/hooks/useGetFinancialData";

import { Container } from "./container";

import TransshipmentIcon from "@/assets/transshipment.svg";

/**
 * Section that contains the transshipment data.
 */
export const Transshipment = () => {
    const { data = {} as FinancialData, isLoading } = useGetFinancialData();

    const transshipment = data.transshipment || ({} as FinancialData["transshipment"]);

    const { roiValue, currentGoalValue, goal, recovery, reduction, reductionControl } = transshipment;

    return (
        <Container
            title="Tempo de transbordo"
            description="Valores em horas dia/máquina"
            icon={TransshipmentIcon}
            testId="transshipment"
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
