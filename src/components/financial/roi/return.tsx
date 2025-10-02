"use client";

import { DollarSign, TrendingUp } from "lucide-react";

import { FinancialData, useGetFinancialData } from "@/utils/hooks/useGetFinancialData";

import { Skeleton } from "@/components/ui/skeleton";

/**
 * Component displayed on bottom of the ROI section that contains the return values.
 */
export const Return = () => {
    const { data = {} as FinancialData, isLoading } = useGetFinancialData();

    const roi = data.roi || ({} as FinancialData["return"]);

    const { dailyReturn, totalReturn, estimatedReturn, currentReturn } = roi;

    return (
        <>
            <div className="z-20 flex w-full flex-wrap items-center justify-between gap-6 xl:flex-nowrap">
                <div className="flex flex-1 flex-col items-start gap-6 md:flex-row md:items-center">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white">
                        <DollarSign className="h-4 w-4 text-custom-green" />
                    </div>
                    <div className="flex flex-col items-start leading-tight">
                        <span className="text-base font-semibold text-white">Retorno total real</span>
                        <span className="text-base font-normal text-white">{`Início da safra - ${
                            isLoading ? "" : dailyReturn.length
                        } dias`}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        {isLoading ? (
                            <Skeleton className="h-[30px] w-48" />
                        ) : (
                            <>
                                <span className="text-sm font-normal leading-tight text-white">R$</span>
                                <span className="text-2xl font-bold leading-tight text-custom-green">
                                    {totalReturn.toLocaleString("pt-BR", {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2,
                                    })}
                                </span>
                            </>
                        )}
                        <TrendingUp className="h-4 w-4 text-custom-green" />
                    </div>
                </div>

                <div className="flex flex-col items-start gap-4 md:flex-row md:items-center">
                    <span className="text-base font-bold leading-tight text-white">Retorno estimado da Safra</span>
                    <div className="flex items-center gap-1">
                        {isLoading ? (
                            <Skeleton className="h-[30px] w-52" />
                        ) : (
                            <>
                                <span className="text-sm font-normal leading-tight text-white">R$</span>
                                <span className="text-2xl font-bold leading-tight text-custom-blue-500">
                                    {estimatedReturn.toLocaleString("pt-BR", {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2,
                                    })}
                                </span>
                            </>
                        )}
                    </div>
                </div>

                <div className="flex items-center justify-center gap-2 rounded-full bg-custom-blue-900 px-3 py-1.5">
                    <span className="text-base font-bold leading-tight text-white">Real x estimado</span>
                    {isLoading ? (
                        <Skeleton className="h-[30px] w-12" />
                    ) : (
                        <span className="text-2xl font-bold leading-tight text-custom-green">
                            {`${currentReturn.toFixed(0)}%`}
                        </span>
                    )}
                </div>
            </div>
        </>
    );
};
