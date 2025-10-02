"use client";

import { FinancialData, useGetFinancialData } from "@/utils/hooks/useGetFinancialData";

import { Container } from "./container";

import MaintenanceTimeIcon from "@/assets/maintenance-time.svg";

/**
 * Section that contains the maintenance time data.
 */
export const MaintenanceTime = () => {
    const { data = {} as FinancialData, isLoading } = useGetFinancialData();

    const maintenanceTime = data.maintenanceTime || ({} as FinancialData["maintenanceTime"]);

    const { roiValue, currentGoalValue, goal, recovery, reduction, reductionControl } = maintenanceTime;

    return (
        <Container
            title="Tempo de manutenção"
            description="Valores em horas dia/máquina"
            icon={MaintenanceTimeIcon}
            testId="maintenance-time"
            roiValue={roiValue}
            isLoading={isLoading}
            currentGoalValue={currentGoalValue}
            goal={goal}
            recovery={recovery}
            reduction={reduction}
            reductionControl={reductionControl}
        />
    );
};
