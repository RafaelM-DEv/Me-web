"use client";

import { Tooltip, ResponsiveContainer, Area, AreaChart as DefaultAreaChart, ReferenceLine } from "recharts";

import { Trend } from "@/utils/types";
import { calculateTendency } from "@/utils/calculateTendency";
import { formatValueToDisplay } from "@/utils/formatValueToDisplay";

interface AreaChartProps {
    data: Trend[];
    description?: string;
    resetAnimation: boolean;
    goal?: number;
}

interface Payload {
    payload: Trend;
}

interface CustomTooltipProps {
    active?: boolean;
    suffix: string;
    payload?: Payload[];
}

/**
 * Custom tooltip component for the line chart.
 * @param active - If the tooltip is active.
 * @param payload - Payload data.
 * @param suffix - Suffix to display.
 * @param isMaintenance - Whether the line chart is for maintenance component.
 */
const CustomTooltip = ({ active = false, payload = [], suffix }: CustomTooltipProps) => {
    const { payload: payloadData } = payload[0] || {};

    if (active) {
        return (
            <div
                className="
                    absolute
                    -left-1/2
                    -top-11
                    z-20
                    flex
                    translate-x-1/2
                    flex-col
                    items-center
                    justify-center
                    gap-1
                    rounded-lg
                    bg-custom-blue-900/90
                    p-1
                "
            >
                <h1 className="w-32 text-center text-[0.70rem] font-normal text-white">
                    {payloadData.date.replace(" ", " - ")}
                </h1>
                <h2 className="text-xs font-semibold text-white">
                    {formatValueToDisplay({ value: payloadData.value, suffix })}
                </h2>
            </div>
        );
    }

    return null;
};

/**
 * Line chart component.
 * @param data - Data to display.
 * @param description - Description of the data.
 */
export const AreaChart = ({ data, description = "h", resetAnimation, goal }: AreaChartProps) => {
    const suffix = description.includes("(h)") ? "h" : "%";

    const trend = calculateTendency(data);

    return (
        <div className="h-12 w-[280px] max-w-[280px] lg:w-full">
            <ResponsiveContainer width="100%" height="100%">
                <DefaultAreaChart data={data} margin={{ top: 0 }}>
                    <Area
                        key={resetAnimation ? undefined : "line"}
                        type="monotone"
                        dataKey="value"
                        stroke={trend > -1 ? "#EF4C51" : "#00B16B"}
                        fill={trend > -1 ? "#EF4C51" : "#00B16B"}
                        strokeWidth={2}
                        dot={false}
                        animationDuration={700}
                        animationEasing="linear"
                        animateNewValues
                    />

                    {goal && <ReferenceLine y={goal} stroke="#42405F" strokeDasharray="2 2" />}

                    <Tooltip content={<CustomTooltip suffix={suffix} />} />
                </DefaultAreaChart>
            </ResponsiveContainer>
        </div>
    );
};
