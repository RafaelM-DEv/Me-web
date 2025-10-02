import { Trend } from "@/utils/types";
import { getControlColor } from "@/utils/getControlColor";
import { formatValueToDisplay } from "@/utils/formatValueToDisplay";

import { AreaChart } from "./area-chart";
import { Skeleton } from "../../ui/skeleton";

export interface CardWrapperProps {
    description: string;
    title: string;
    progress: string;
    control?: string;
    trend?: Trend[];
    isLoading?: boolean;
    resetAnimation?: boolean;
    goal: number;
    isPercentage?: boolean;
}

/**
 * Motor card component that will display the motor data inside the performance component.
 * @param description - Description of the motor data.
 * @param progress - Progress value.
 * @param control - Control value.
 * @param trend - Trend value.
 * @param isLoading - Whether the data is loading.
 * @param resetAnimation - Whether the animation should be reset.
 */
export const CardWrapper = ({
    description,
    progress,
    title,
    control,
    trend,
    isLoading = true,
    resetAnimation = true,
    goal,
    isPercentage = false,
}: CardWrapperProps) => {
    return (
        <div className="flex w-full flex-col items-center justify-between gap-6 rounded-2xl border border-custom-gray-300 bg-custom-gray-200 p-4 md:flex-row md:gap-8 xl:h-[69px]">
            {/* Title */}
            <div
                className={`
                    flex
                    w-full
                    items-center
                    justify-center
                    gap-1
                    md:w-[132px]
                    md:flex-col
                    md:items-start
                    md:justify-start
                    md:gap-0.5
                `}
            >
                <h1 className="line-clamp-1 text-sm font-semibold text-custom-blue-700" title={title}>
                    {title}
                </h1>
                <p className="line-clamp-1 text-xs font-normal text-custom-gray-500" title={description}>
                    {description}
                </p>
            </div>

            <div className="flex flex-col items-center">
                {/* Data information */}
                {!isLoading ? (
                    <>
                        <h2 className="text-lg  font-bold text-custom-blue-900">{progress}</h2>
                        <span className="text-[0.625rem] font-normal text-custom-gray-500">
                            {`
                             Meta - ${formatValueToDisplay({ value: goal, suffix: isPercentage ? "%" : "h" })}
                            `}
                        </span>
                    </>
                ) : (
                    <Skeleton className="h-9 w-[52px] rounded-md" />
                )}
            </div>

            <div
                className={`
                    flex
                    flex-1
                    justify-center
                `}
            >
                {!isLoading ? (
                    trend && (
                        <AreaChart data={trend} description={description} resetAnimation={resetAnimation} goal={goal} />
                    )
                ) : (
                    <Skeleton className="h-12 w-[280px] max-w-[280px] rounded-md lg:w-full" />
                )}
            </div>

            {control && (
                <div className="flex w-[76px] flex-col items-center justify-center gap-1">
                    <span className={`text-[0.625rem] font-medium text-custom-blue-700`}>Relação - Meta</span>

                    {!isLoading ? (
                        <p
                            className={`
                            text-xs
                            font-semibold
                            ${getControlColor(control, "text-custom-blue-700", true)}
                        `}
                        >
                            {control}
                        </p>
                    ) : (
                        <Skeleton className="h-4 w-[55px] rounded-md" />
                    )}
                </div>
            )}
        </div>
    );
};
