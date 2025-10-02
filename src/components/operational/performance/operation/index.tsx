import Image from "next/image";

import { Skeleton } from "@/components/ui/skeleton";

import { CircularProgress } from "./circular-progress";

import Harvester from "@/assets/harvester-banner.svg";

export interface OperationData {
    title: string;
    description: string;
    progress: number;
    time: number;
    color: string;
}

interface OperationProps {
    operationData: OperationData[];
    total_time: number;
    isLoading: boolean;
    resetAnimation: boolean;
}

/**
 * Operation component that will display the operation data inside the performance component.
 * @param operationData - Operation data.
 * @param total_time - Total time of operation.
 * @param isLoading - Whether the data is loading.
 * @param resetAnimation - Whether the animation should be reset.
 */
export const Operation = ({ operationData, total_time, isLoading, resetAnimation }: OperationProps) => {
    return (
        <div
            className="
                relative
                flex
                h-auto
                w-full
                flex-col
                items-start
                justify-between
                gap-6
                overflow-hidden
                rounded-2xl
                bg-custom-blue-700
                p-6
                md:h-[386px]
            "
        >
            {/* Background Image */}
            <div className="absolute left-0 top-0 z-10 h-full w-full bg-gradient-to-r from-[#050412] to-[#05041200]">
                <Image
                    src={Harvester}
                    alt="Harvester"
                    priority
                    width={534}
                    height={319}
                    className="absolute bottom-0 opacity-40 md:-right-6"
                />
            </div>

            {/* Title */}
            <div className="z-20 flex w-full items-center justify-between">
                <h1 className="text-sm font-semibold text-white">Tempo de Jornada da Frota</h1>
                {!isLoading ? (
                    <div className="flex items-center justify-center rounded-full bg-white px-2 py-1">
                        <p className="text-sm font-bold text-custom-blue-500">{`${total_time?.toFixed(0)}h`}</p>
                    </div>
                ) : (
                    <Skeleton className="h-7 w-12 rounded-full" />
                )}
            </div>

            {/* Divider */}
            <div className="z-20 flex h-px w-full flex-none bg-custom-gray-700" />

            {operationData.map((data, index) => (
                <div
                    key={index}
                    className="z-20 mt-2 flex h-full w-full flex-col items-center justify-between gap-6 md:mt-0 md:flex-row md:gap-4"
                >
                    {/* Circular progress bar */}
                    <CircularProgress
                        progress={data.progress}
                        color={data.color}
                        isLoading={isLoading}
                        resetAnimation={resetAnimation}
                    />

                    <div className="flex w-full items-center justify-between gap-4 md:flex-1">
                        {/* Data information */}
                        <div className="flex w-full flex-col items-start gap-0.5">
                            <div className="flex items-center gap-2">
                                <div
                                    className="h-[6px] w-[6px] flex-none rounded-full"
                                    style={{ backgroundColor: data.color }}
                                />
                                <h1 className="relative text-sm font-semibold text-white">{data.title}</h1>
                            </div>
                            <p className="text-xs font-normal text-custom-gray-200">{data.description}</p>
                        </div>

                        {/* Time of the operation */}
                        {!isLoading ? (
                            <p className="text-sm font-bold text-white">{`${data.time?.toFixed(1)}h`}</p>
                        ) : (
                            <Skeleton className="h-5 w-12 rounded-md" />
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};
