import { formatValueToDisplay } from "@/utils/formatValueToDisplay";

import { Skeleton } from "@/components/ui/skeleton";

interface CircularProgressProps {
    progress: number;
    color: string;
    isLoading: boolean;
    resetAnimation: boolean;
}

/**
 * Circular progress bar component for the operation data.
 * @param progress - Progress value.
 * @param color - Color of the progress bar.
 * @param isLoading - Whether the data is loading.
 * @param resetAnimation - Whether the animation should be reset.
 */
export const CircularProgress = ({ progress = 0, color, isLoading, resetAnimation }: CircularProgressProps) => {
    const safeProgress = resetAnimation ? 0 : progress > 100 ? 100 : progress;

    const radius = 24;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (safeProgress / 100) * circumference;

    return (
        <div className="relative">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="54"
                height="54"
                viewBox="0 0 54 54"
                fill="none"
                className="relative h-16 w-16 md:h-[54px] md:w-[54px]"
            >
                {/* Background Circle */}
                <path
                    d="M27 3C30.1517 3 33.2726 3.62078 36.1844 4.82689C39.0962 6.033 41.742 7.80083 43.9706 10.0294C46.1992 12.258 47.967 14.9038 49.1731 17.8156C50.3792 20.7274 51 23.8483 51 27C51 30.1517 50.3792 33.2726 49.1731 36.1844C47.967 39.0962 46.1992 41.742 43.9706 43.9706C41.742 46.1992 39.0962 47.967 36.1844 49.1731C33.2726 50.3792 30.1517 51 27 51C23.8483 51 20.7274 50.3792 17.8156 49.1731C14.9038 47.967 12.258 46.1992 10.0294 43.9706C7.80082 41.7419 6.033 39.0962 4.82689 36.1844C3.62078 33.2726 3 30.1517 3 27C3 23.8483 3.62078 20.7274 4.8269 17.8156C6.03301 14.9038 7.80084 12.258 10.0294 10.0294C12.2581 7.80082 14.9038 6.033 17.8156 4.82689C20.7274 3.62077 23.8483 3 27 3L27 3Z"
                    stroke="white"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />

                {/* Progress Circle */}
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="54"
                    height="54"
                    viewBox="0 0 54 54"
                    fill="none"
                    className="absolute left-1/2 -translate-x-1/2"
                >
                    <path
                        d="M27 3C30.1517 3 33.2726 3.62078 36.1844 4.82689C39.0962 6.033 41.742 7.80083 43.9706 10.0294C46.1992 12.258 47.967 14.9038 49.1731 17.8156C50.3792 20.7274 51 23.8483 51 27C51 30.1517 50.3792 33.2726 49.1731 36.1844C47.967 39.0962 46.1992 41.742 43.9706 43.9706C41.742 46.1992 39.0962 47.967 36.1844 49.1731C33.2726 50.3792 30.1517 51 27 51C23.8483 51 20.7274 50.3792 17.8156 49.1731C14.9038 47.967 12.258 46.1992 10.0294 43.9706C7.80082 41.7419 6.033 39.0962 4.82689 36.1844C3.62078 33.2726 3 30.1517 3 27C3 23.8483 3.62078 20.7274 4.8269 17.8156C6.03301 14.9038 7.80084 12.258 10.0294 10.0294C12.2581 7.80082 14.9038 6.033 17.8156 4.82689C20.7274 3.62077 23.8483 3 27 3L27 3Z"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        stroke={color}
                        className={`transition-all duration-700 ease-linear ${resetAnimation && "transition-none"}`}
                    />
                </svg>
            </svg>

            {/* Progress Value */}
            {!isLoading ? (
                <h1 className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-sm font-bold text-white">
                    {formatValueToDisplay({ value: progress, suffix: "%", precision: 0 })}
                </h1>
            ) : (
                <Skeleton className="absolute left-1/2 top-1/2 h-2 w-5 -translate-x-1/2 -translate-y-1/2 rounded-sm " />
            )}
        </div>
    );
};
