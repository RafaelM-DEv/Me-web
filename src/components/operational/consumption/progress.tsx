import { cn } from "@/utils/cn";

interface ProgressProps {
    progress: number;
    color: string;
    resetAnimation: boolean;
    className: string;
}

/**
 * Progress bar component for the consumption.
 * @param progress - Progress value.
 * @param color - Color of the progress bar.
 * @param resetAnimation - Whether the animation should be reset.
 */
export const Progress = ({ progress = 0, color, resetAnimation, className }: ProgressProps) => {
    const safeProgress = progress > 100 ? 100 : progress;

    const progressBarHeight = 12;
    const cornerRadius = progressBarHeight / 2;

    const svgClassName = cn("z-10 -rotate-90", className);

    const widthClassName = cn(className);

    return (
        <svg xmlns="http://www.w3.org/2000/svg" height={progressBarHeight} fill="none" className={svgClassName}>
            {/* Background Rectangle */}
            <rect height={progressBarHeight} fill="#EFEEF9" rx={cornerRadius} className={widthClassName} />

            {/* Progress Rectangle */}
            <rect
                x="0"
                y="0"
                height={progressBarHeight}
                fill={color}
                clipPath="url(#clip-path)"
                rx={cornerRadius}
                width={`${resetAnimation ? 0 : safeProgress}%`}
                className={`transition-all duration-700 ease-linear ${resetAnimation && "transition-none"}`}
            />

            {/* Clip Path for rounded corners */}
            <defs>
                <clipPath id="clip-path">
                    <rect className={widthClassName} height={progressBarHeight} rx={cornerRadius} />
                </clipPath>
            </defs>
        </svg>
    );
};
