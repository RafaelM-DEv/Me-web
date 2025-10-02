"use client";

import { useState } from "react";

import { Tooltip, TooltipArrow, TooltipContent, TooltipPortal, TooltipProvider, TooltipTrigger } from "./tooltip";

interface ProgressbarProps {
    progress: number;
    color: string;
    resetAnimation: boolean;
    goal?: number;
}

export const Progressbar = ({ progress = 0, goal, color, resetAnimation }: ProgressbarProps) => {
    const [isOpen, setIsOpen] = useState(false);

    const progressBarHeight = 12;
    const cornerRadius = progressBarHeight / 2;

    const safeProgress = progress > 100 ? 100 : progress;

    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            height={progressBarHeight}
            fill="none"
            width="100%"
            className="relative z-10"
            onClick={() => setIsOpen(!isOpen)}
        >
            <rect height={progressBarHeight} fill="#EFEEF9" rx={cornerRadius} width="100%" />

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
                    <rect width="100%" height={progressBarHeight} rx={cornerRadius} />
                </clipPath>
            </defs>

            {goal && (
                <TooltipProvider>
                    <Tooltip delayDuration={0} open={isOpen} onOpenChange={() => setIsOpen(!isOpen)}>
                        <TooltipTrigger asChild>
                            <line
                                x1={`${goal}%`}
                                y1="0"
                                x2={`${goal}%`}
                                y2={progressBarHeight}
                                stroke="#42405F"
                                strokeWidth={resetAnimation ? 0 : "1.5"}
                                className={`transition-all ${resetAnimation && "transition-none"}`}
                            />
                        </TooltipTrigger>
                        <TooltipPortal>
                            <TooltipContent className="flex flex-col items-center justify-center gap-1 rounded-lg border-0 bg-custom-blue-900/90 p-2">
                                <div className="flex items-center gap-1 text-xs text-white">
                                    <span className="font-semibold">Meta:</span>
                                    <span className="font-bold ">{goal}%</span>
                                </div>
                                <TooltipArrow className="fill-custom-blue-900/90" />
                            </TooltipContent>
                        </TooltipPortal>
                    </Tooltip>
                </TooltipProvider>
            )}
        </svg>
    );
};
