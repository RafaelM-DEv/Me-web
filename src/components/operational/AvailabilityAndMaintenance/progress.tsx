import { getControlColor } from "@/utils/getControlColor";
import { formatValueToDisplay } from "@/utils/formatValueToDisplay";

import { Skeleton } from "../../ui/skeleton";
import { Progressbar } from "../../ui/progressbar";

interface ProgressProps {
    title: string;
    progress: number;
    control: string;
    color: string;
    isLoading: boolean;
    resetAnimation: boolean;
    goal?: number;
}

/**
 * Progress bar component for the availability.
 * @param title - Title of the progress data.
 * @param progress - Progress value.
 * @param control - Control value.
 * @param color - Color of the progress bar.
 * @param isLoading - Whether the data is loading.
 * @param resetAnimation - Whether the animation should be reset.
 */
export const Progress = ({ title, progress = 0, control, color, isLoading, resetAnimation, goal }: ProgressProps) => {
    return (
        <div className="flex w-full flex-col items-center justify-between gap-6 p-4 md:flex-row md:gap-3 2xl:gap-4">
            <div className="flex w-full flex-col items-start justify-center gap-4">
                <div className="flex w-full flex-col items-center justify-between gap-4 md:flex-row md:gap-0">
                    {/* Title */}
                    <h1 className="text-sm font-semibold text-custom-blue-700">{title}</h1>

                    {/* Data information */}
                    {!isLoading ? (
                        <div className="flex items-center gap-2">
                            <p className="text-base font-bold text-custom-blue-700 transition-all duration-500 ease-linear">
                                {formatValueToDisplay({ value: progress, suffix: "%" })}
                            </p>
                        </div>
                    ) : (
                        <Skeleton className="h-6 w-[56px] rounded-md" />
                    )}
                </div>

                <Progressbar progress={progress} color={color} resetAnimation={resetAnimation} goal={goal} />
            </div>

            <div className="flex w-[76px] flex-none flex-col items-center justify-center gap-1">
                <span className={`text-[0.625rem] font-medium text-custom-blue-700`}>Relação - Meta</span>
                {!isLoading ? (
                    <p
                        className={`
                            text-xs
                            font-semibold
                            ${getControlColor(control, "text-custom-blue-700")}
                        `}
                    >
                        {control}
                    </p>
                ) : (
                    <Skeleton className="h-4 w-[55px] rounded-md" />
                )}
            </div>
        </div>
    );
};
