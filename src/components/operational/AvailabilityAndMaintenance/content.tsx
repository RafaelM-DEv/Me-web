"use client";

import { useMemo } from "react";

import { Data, Trend } from "@/utils/types";
import { useGetData } from "@/utils/hooks/useGetData";
import { formatValueToDisplay } from "@/utils/formatValueToDisplay";
import { useResetAnimation } from "@/utils/hooks/useResetAnimation";

import { Progress } from "./progress";
import { Container } from "../../ui/container";
import { NavigateButton } from "../navigate-button";
import { Equipment } from "./maintenance/equipment";
import { CardWrapper, CardWrapperProps } from "./maintenance/card-wrapper";

import MaintenanceIcon from "@/assets/maintenance.svg";
import AvailabilityIcon from "@/assets/availability.svg";

interface MaintenanceData {
    total: number;
    totalDailyTime: number;
    totalDailyTimeControl: number;
    totalDailyPercentage: number;
    totalDailyPercentageControl: number;
    maintenanceTrend: Trend[];
    goal: number;
    totalDailyTimeGoal: number;
    totalDailyPercentageGoal: number;
    totalMaintenanceMachines: number;
}

interface AvailabilityData {
    operationalEfficiency: Data;
    machineUtilizationRate: Data;
    mechanicalAvailability: Data;
    maintenance: MaintenanceData;
}

export interface FormattedAvailabilityData {
    title: string;
    progress: number;
    control: string;
    color: string;
    goal?: number;
}

/**
 *  Format the availability data to display.
 * @param availabilityData - Availability data returned from API.
 */
const formatAvailabilityData = (availabilityData: AvailabilityData): FormattedAvailabilityData[] => {
    const { machineUtilizationRate, mechanicalAvailability, operationalEfficiency } = availabilityData;

    return [
        {
            title: "Disponibilidade de manutenção",
            progress: mechanicalAvailability?.total,
            control: formatValueToDisplay({ value: mechanicalAvailability?.control, suffix: "%", showSignal: true }),
            color: "#00B16B",
            goal: mechanicalAvailability?.goal,
        },
        {
            title: "Eficiência operacional",
            progress: operationalEfficiency?.total,
            control: formatValueToDisplay({ value: operationalEfficiency?.control, suffix: "%", showSignal: true }),
            color: "#24C0DE",
            goal: operationalEfficiency?.goal,
        },
        {
            title: "Taxa de utilização da frota",
            progress: machineUtilizationRate?.total,
            control: formatValueToDisplay({ value: machineUtilizationRate?.control, suffix: "%", showSignal: true }),
            color: "#8F8CB5",
            goal: machineUtilizationRate?.goal,
        },
    ];
};

/**
 * Format the motor data to be displayed.
 * @param performanceData - Performance data.
 */
const formatMaintenanceData = (maintenanceData: MaintenanceData): CardWrapperProps[] => {
    return [
        {
            title: "Total no período (h)",
            value: formatValueToDisplay({ value: maintenanceData?.total }),
            control: formatValueToDisplay({ value: maintenanceData?.totalDailyPercentageControl, suffix: "h" }),
            goal: formatValueToDisplay({ value: maintenanceData?.goal, suffix: "h" }),
        },
        {
            title: "Por equipamento (h)",
            value: formatValueToDisplay({ value: maintenanceData?.totalDailyTime }),
            control: formatValueToDisplay({ value: maintenanceData?.totalDailyTimeControl, suffix: "h" }),
            goal: formatValueToDisplay({ value: maintenanceData?.totalDailyTimeGoal, suffix: "h" }),
        },
        {
            title: "Porcentagem por dia",
            value: formatValueToDisplay({ value: maintenanceData?.totalDailyPercentage, suffix: "%" }),
            control: formatValueToDisplay({ value: maintenanceData?.totalDailyPercentageControl, suffix: "%" }),
            goal: formatValueToDisplay({ value: maintenanceData?.totalDailyPercentageGoal, suffix: "%" }),
        },
    ];
};

/**
 * Content that will be displayed in the availability and maintenance card.
 */
export const Content = () => {
    const {
        data: availabilityData = {} as AvailabilityData,
        isLoading,
        isRefetching,
    } = useGetData<AvailabilityData>({ url: "/availability", refetchInterval: 25 * 1000 });

    const resetAnimation = useResetAnimation(isRefetching);

    const maintenanceData = availabilityData?.maintenance;

    const formattedAvailabilityData = useMemo(() => formatAvailabilityData(availabilityData), [availabilityData]);

    const formattedMaintenanceData = useMemo(() => formatMaintenanceData(maintenanceData), [maintenanceData]);

    return (
        <>
            {/* Availability component */}
            <Container
                testId="availability"
                title="Disponibilidade"
                description="Disponibilidade operacional da frota"
                icon={AvailabilityIcon}
                haveDivider
            >
                <div className="flex w-full flex-col items-start justify-start gap-3 lg:gap-1 xl:gap-3">
                    {formattedAvailabilityData.map((availability, index) => (
                        <Progress key={index} {...availability} isLoading={isLoading} resetAnimation={resetAnimation} />
                    ))}
                </div>
            </Container>

            {/* Maintenance component */}
            <Container
                testId="maintenance"
                title="Manutenção"
                description="Valores em horas da manutenção"
                icon={MaintenanceIcon}
                additionalContent={<NavigateButton link="http://ag4.wolk.com.br/map_maintenance" />}
            >
                <div className="flex w-full flex-wrap items-center justify-between gap-4">
                    <>
                        {formattedMaintenanceData.map((maintenance, index) => (
                            <CardWrapper key={index} {...maintenance} isLoading={isLoading} />
                        ))}
                        <Equipment total={maintenanceData?.totalMaintenanceMachines} />
                    </>
                </div>
            </Container>
        </>
    );
};
