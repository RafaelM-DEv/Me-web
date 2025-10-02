"use client";

import { CheckCircle } from "lucide-react";

import { useRefetchAlerts } from "@/utils/hooks/useRefetchAlerts";

import { Card } from "./card";
import { Skeleton } from "../../ui/skeleton";
import { Container } from "../../ui/container";

import { Filters } from "./filters";
import { FiltersPopover } from "./filtersPopover";

import AlertsIcon from "@/assets/alerts.svg";

/**
 * Alerts component.
 */
export const Alerts = () => {
    const { data: alertsData, isLoading } = useRefetchAlerts();

    const alerts = alertsData?.alerts ?? [];
    const sensors = alertsData?.sensors ?? [];

    const news = alerts?.filter((alert) => alert.type === "danger")?.length;

    return (
        <Container
            testId="alerts"
            title={`Alertas, ${alerts?.length ?? ""}`}
            description="Lista de alertas de sensores das máquinas"
            icon={AlertsIcon}
            alertData={{ news, isLoading }}
            className="relative max-h-[606px] min-h-[606px] lg:w-1/2 xl:w-full"
            additionalContent={<FiltersPopover sensors={sensors} />}
        >
            <Filters sensors={sensors} />

            <div
                className="
                    flex
                    h-full
                    w-full
                    items-start
                    justify-start
                    overflow-x-hidden
                    overflow-y-scroll
                    scrollbar
                    scrollbar-thumb-custom-gray-500/10
                    scrollbar-thumb-rounded-full
                    scrollbar-w-[6px]
                "
            >
                {!isLoading ? (
                    !isLoading && alerts?.length > 0 ? (
                        <div className="mr-2 flex w-full flex-col items-start rounded-lg border border-custom-gray-400">
                            {alerts?.map((alert, index) => <Card key={index} {...alert} />)}
                        </div>
                    ) : (
                        <div className="flex h-full w-full items-center justify-center gap-1">
                            <p className="text-sm font-normal text-custom-blue-900">Nenhum alerta encontrado</p>
                            <CheckCircle className="h-4 w-4 text-custom-green" />
                        </div>
                    )
                ) : (
                    <Skeleton className="mr-2 h-full min-h-[488px] w-full rounded-lg" />
                )}
            </div>
        </Container>
    );
};
