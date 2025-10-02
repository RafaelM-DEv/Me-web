import { getControlColor } from "@/utils/getControlColor";

import { Skeleton } from "@/components/ui/skeleton";

export interface CardWrapperProps {
    title: string;
    value: string;
    goal: string;
    control: string;
    isLoading?: boolean;
}

export const CardWrapper = ({ title, value, goal, control, isLoading }: CardWrapperProps) => {
    return (
        <div
            className="
                flex
                h-[123px]
                w-full
                flex-col
                items-start
                justify-center
                gap-3
                rounded-2xl
                border
                border-custom-gray-300
                bg-custom-gray-200
                p-3
                xs:max-w-[calc(50%-8px)]
            "
        >
            <h1 className="line-clamp-1 flex-none text-xs font-semibold leading-tight text-custom-gray-700">{title}</h1>

            <h2 className="h-full w-full text-center text-lg font-bold text-custom-blue-900">{value}</h2>

            <div className="flex w-full items-center justify-between gap-2">
                <div className="flex flex-col items-center gap-0.5">
                    <span className="text-[0.625rem] font-normal leading-tight text-custom-gray-500">Meta</span>
                    <h3 className="text-xs font-semibold leading-tight text-custom-blue-900">{goal}</h3>
                </div>

                <div className="flex flex-col items-center gap-0.5">
                    {!isLoading ? (
                        <>
                            <span className="text-[0.625rem] font-normal leading-tight text-custom-gray-500">
                                Relação - Meta
                            </span>
                            <h3
                                className={`
                                        text-xs
                                        font-semibold
                                        leading-tight
                                        ${getControlColor(control, "text-custom-blue-900", true)}
                                    `}
                            >
                                {control}
                            </h3>
                        </>
                    ) : (
                        <Skeleton className="h-5 w-16 rounded-md" />
                    )}
                </div>
            </div>
        </div>
    );
};
