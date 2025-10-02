import { ReactNode } from "react";

import Image from "next/image";

import { cn } from "@/utils/cn";

import { Skeleton } from "./skeleton";

interface AlertData {
    news: number;
    isLoading: boolean;
}

interface ContainerProps {
    testId: string;
    title: string;
    description: string;
    icon: string;
    children: ReactNode;
    haveDivider?: boolean;
    className?: string;
    alertData?: AlertData;
    additionalContent?: ReactNode;
}

/**
 * Container component that will be wrapper all the components inside the application.
 * @param title - Title of the container.
 * @param testId - Test id of the container.
 * @param description - Description of the container.
 * @param icon - Icon of the container.
 * @param haveDivider - If the container will have a divider.
 * @param children - The content of the components wrapped by the container.
 * @param className - Additional classes for the container.
 * @param alertData - Information of the alerts.
 * @param additionalContent - Additional content for the container.
 */
export const Container = ({
    testId,
    children,
    description,
    icon,
    title,
    haveDivider = false,
    alertData,
    className,
    additionalContent,
}: ContainerProps) => {
    return (
        <div
            data-testid={testId}
            className={cn(
                "flex h-full w-full flex-col items-start justify-between gap-4 rounded-2xl bg-white p-4",
                className,
            )}
        >
            {/* Header */}
            <div className="flex w-full items-center justify-between">
                <div className="flex flex-1 items-center gap-4">
                    {/* Icon */}
                    <div className="flex h-9 w-9 flex-none items-center justify-center overflow-hidden rounded-lg bg-custom-gray-500/10">
                        <Image alt={icon} src={icon} priority className="h-auto w-auto" />
                    </div>

                    {/* Title and Description*/}
                    <div className="align-start flex flex-col gap-2 overflow-hidden md:max-h-10 md:gap-0.5">
                        <div className="flex items-center gap-2">
                            <h1 className="line-clamp-1 text-base font-bold leading-tight text-custom-blue-900">
                                {title}
                            </h1>
                            {alertData &&
                                (!alertData.isLoading ? (
                                    <div className="flex items-center justify-center gap-1 rounded-full bg-custom-red px-[6px] py-0.5">
                                        <p className="text-xs font-bold  text-white">{alertData.news}</p>
                                        <p className="text-xs font-bold text-white">novos</p>
                                    </div>
                                ) : (
                                    <Skeleton className="h-5 w-[60px]" />
                                ))}
                        </div>
                        <p
                            className="line-clamp-1 text-xs font-normal leading-tight text-custom-gray-500"
                            title={description}
                        >
                            {description}
                        </p>
                    </div>
                </div>

                {additionalContent && additionalContent}
            </div>

            {/* Divider */}
            {haveDivider && <div className="flex h-px w-full flex-none bg-custom-gray-300" />}

            {/* Content */}
            {children}
        </div>
    );
};
