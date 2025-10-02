import { formatValueToDisplay } from "@/utils/formatValueToDisplay";

import { Skeleton } from "../../ui/skeleton";

interface CircularProgressProps {
    progress: number;
    isLoading: boolean;
    resetAnimation: boolean;
}

/**
 * Circular progress bar component for the efficiency.
 * @param progress - Progress value.
 * @param isLoading - Whether the data is loading.
 * @param resetAnimation - Whether the animation should be reset.
 */
export const CircularProgress = ({ progress = 0, isLoading, resetAnimation }: CircularProgressProps) => {
    const safeProgress = resetAnimation ? 0 : progress > 100 ? 100 : progress;

    // Calculate the dash array and offset based on the progress percentage
    const circumference = 3.14159 * 2 * 32.5;
    const dashArray = `${circumference}`;
    const dashOffset = circumference - (safeProgress / 100) * circumference;

    return (
        <div className="relative w-full">
            {/* Background Circle */}
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="130"
                height="70"
                viewBox="0 0 130 70"
                fill="none"
                className="absolute left-1/2 top-0 -translate-x-1/2"
            >
                <path
                    d="M125 65C125 57.1207 123.448 49.3185 120.433 42.039C117.417 34.7595 112.998 28.1451 107.426 22.5736C101.855 17.0021 95.2406 12.5825 87.961 9.56723C80.6815 6.55195 72.8793 5 65 5C57.1207 4.99999 49.3186 6.55194 42.039 9.56721C34.7595 12.5825 28.1451 17.0021 22.5736 22.5736C17.0021 28.1451 12.5825 34.7594 9.56724 42.039C6.55195 49.3185 5 57.1207 5 65"
                    stroke="#EFEEF9"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>

            {/* Progress Circle */}
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="130"
                height="70"
                viewBox="0 0 130 70"
                fill="none"
                className="absolute left-1/2 top-0 -translate-x-1/2"
            >
                <path
                    d="M5 65C5 57.1207 6.55195 49.3185 9.56721 42.039C12.5825 34.7595 17.0021 28.1451 22.5736 22.5736C28.1451 17.0021 34.7594 12.5825 42.039 9.56724C49.3185 6.55195 57.1207 5 65 5C72.8793 5 80.6815 6.55194 87.961 9.56721C95.2406 12.5825 101.855 17.0021 107.426 22.5736C112.998 28.1451 117.417 34.7594 120.433 42.039C123.448 49.3185 125 57.1207 125 65"
                    stroke="#24C0DE"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray={dashArray}
                    strokeDashoffset={dashOffset}
                    className={`transition-all duration-700 ease-linear ${resetAnimation && "transition-none"}`}
                />
            </svg>

            {/* Progress Value */}
            {!isLoading ? (
                <div className="absolute left-1/2 top-10 flex -translate-x-1/2 flex-col items-center xl:gap-1">
                    <h1 className="text-lg font-bold text-custom-blue-900">
                        {formatValueToDisplay({ value: progress, suffix: "%" })}
                    </h1>
                    <span className="text-[0.625rem] font-normal text-custom-gray-500">Meta - 66%</span>
                </div>
            ) : (
                <Skeleton className="absolute left-1/2 top-10 h-6 w-[68px] -translate-x-1/2 rounded-sm" />
            )}
        </div>
    );
};
