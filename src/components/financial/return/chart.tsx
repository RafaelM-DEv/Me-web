"use client";

import { memo } from "react";
import { useSearchParams } from "next/navigation";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { Chart as ChartType, ChartData } from "@/utils/hooks/useGetFinancialData";

import { Category, colorsMap } from "./";

interface ChartProps {
    data: ChartType[];
}
interface Payload {
    payload: {
        label: string;
        consumption: ChartData;
        maintenanceTime: ChartData;
        transshipment: ChartData;
        idleness: ChartData;
        operationalStops: ChartData;
    };
}

interface CustomTooltipProps {
    active?: boolean;
    payload?: Payload[];
}

/**
 * Handle the chart payload data to be displayed in the tooltip
 * @param active - If the tooltip is active
 * @param payloadData - Chart payload data
 */
const handlePayloadData = (active: boolean, payloadData: Payload["payload"]) => {
    const handledPayloadData: { key: string; value: number; label: string }[] = [];

    if (active) {
        Object.entries(payloadData).map(([key, value]) => {
            if (key !== "label" && typeof value === "object") {
                handledPayloadData.push({
                    key,
                    value: value.value,
                    label: value.label,
                });
            }
        });
    }

    const sortedPayloadData = handledPayloadData.sort((a, b) => b.value - a.value);

    return sortedPayloadData;
};

/**
 * Custom tooltip component for the chart
 * @param active - If the tooltip is active
 * @param payload - Chart payload data
 */
const CustomTooltip = memo(({ active = false, payload = [] }: CustomTooltipProps) => {
    const { payload: payloadData } = payload[0] || {};

    const handledPayloadData = handlePayloadData(active, payloadData);

    if (active) {
        return (
            <div
                className="
                    z-20
                    flex
                    flex-col
                    items-center
                    justify-center
                    gap-2
                    rounded-lg
                    bg-custom-blue-900/90
                    p-2
                "
            >
                <h1 className="text-center text-sm font-bold text-white">{payloadData.label}</h1>
                <div className="flex flex-col items-start justify-start gap-2">
                    {handledPayloadData.map((data) => (
                        <div key={data?.key} className="flex items-center justify-center gap-2">
                            <div
                                className="h-2 w-2 flex-none rounded-full"
                                style={{ background: colorsMap[(data?.key as Category) || "consumption"] }}
                            />
                            <h1 className="text-xs font-medium text-white">{data?.label + ":"}</h1>
                            <h2 className="text-xs font-semibold text-white">
                                <span className="text-[0.6rem] font-normal">R$ </span>
                                {data?.value?.toFixed(2).replace(".", ",")}
                            </h2>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return null;
});

CustomTooltip.displayName = "CustomTooltip"; // Add display name to the component

/**
 * Chart component that will be displayed in the financial return component.
 * @param data - Chart data
 */
export const Chart = ({ data }: ChartProps) => {
    const searchParams = useSearchParams();

    const categories = searchParams.get("categories") || "all";

    const displayLine = (category: Category) => {
        return categories === "all" || categories.includes(category);
    };

    return (
        <div className="relative flex h-[250px] w-full flex-col bg-transparent xl:h-full">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ left: -22, bottom: -12, top: 10, right: 20 }}>
                    <YAxis className="text-[0.625rem] font-semibold text-custom-gray-500" />
                    <XAxis dataKey="label" className="text-[0.625rem] font-semibold text-custom-gray-500" />
                    {displayLine("consumption") && (
                        <Line
                            type="monotone"
                            dataKey="consumption.value"
                            stroke="#E5BE00"
                            strokeWidth={2}
                            dot={false}
                        />
                    )}
                    {displayLine("idleness") && (
                        <Line type="monotone" dataKey="idleness.value" stroke="#8F8CB5" strokeWidth={2} dot={false} />
                    )}
                    {displayLine("operationalStops") && (
                        <Line
                            type="monotone"
                            dataKey="operationalStops.value"
                            stroke="#1c899e"
                            strokeWidth={2}
                            dot={false}
                        />
                    )}
                    {displayLine("maintenanceTime") && (
                        <Line
                            type="monotone"
                            dataKey="maintenanceTime.value"
                            stroke="#EF4C51"
                            strokeWidth={2}
                            dot={false}
                        />
                    )}
                    {displayLine("transshipment") && (
                        <Line
                            type="monotone"
                            dataKey="transshipment.value"
                            stroke="#00B16B"
                            strokeWidth={2}
                            dot={false}
                        />
                    )}
                    <Tooltip content={<CustomTooltip />} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};
