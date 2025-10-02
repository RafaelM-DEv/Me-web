"use client";

import { FinancialData, useGetFinancialData } from "@/utils/hooks/useGetFinancialData";

import { Container } from "./container";

import ConsumptionIcon from "@/assets/financial-consumption.svg";

/**
 * Section that contains the consumption data.
 */
export const Consumption = () => {
    const { data = {} as FinancialData, isLoading } = useGetFinancialData();

    const consumption = data.consumption || ({} as FinancialData["consumption"]);

    const { roiValue, currentGoalValue, goal, reduction, economyPerHour, emission, totalEconomy } = consumption;

    return (
        <Container
            title="Consumo de combustíveis"
            description="Valores de consumo máquina litros/hora (L/h)"
            icon={ConsumptionIcon}
            testId="consumption"
            roiValue={roiValue}
            currentGoalValue={currentGoalValue}
            goal={goal}
            reduction={reduction}
            economyPerHour={economyPerHour}
            emission={emission}
            totalEconomy={totalEconomy}
            consumptionCard
            isLoading={isLoading}
        />
    );
};
