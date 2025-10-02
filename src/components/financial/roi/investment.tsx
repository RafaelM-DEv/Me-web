"use client";

import { FinancialData, useGetFinancialData } from "@/utils/hooks/useGetFinancialData";

import { Total } from "./total";
import { Suspense } from "react";
import { RoiValue } from "./roi-value";

/**
 * Component displayed on top of the ROI section that contains the investment and some return values.
 */
export const Investment = () => {
    const { data = {} as FinancialData, isLoading } = useGetFinancialData();

    const roi = data.roi || ({} as FinancialData["roi"]);

    const { investmentPerHour, returnPerHour, roiValue } = roi;

    return (
        <div className="z-20 flex w-full flex-col items-start justify-between gap-6 xl:flex-row xl:items-center">
            <div className="flex flex-col items-start gap-6 md:flex-row md:items-center">
                <Suspense>
                    <Total
                        title="Investimento AG4 (R$/h)"
                        value={investmentPerHour}
                        className="bg-white text-custom-blue-500"
                        isLoading={isLoading}
                    />
                    <Total
                        title="Retorno frota monitorada (R$/h)"
                        value={returnPerHour}
                        className="bg-custom-green text-white"
                        isLoading={isLoading}
                    />
                </Suspense>
            </div>
            <div className="flex flex-1 flex-col items-start justify-end gap-4 md:flex-row md:items-center">
                <span className="text-md font-semibold text-white">ROI - Retorno sobre investimento</span>
                <div className="flex items-center gap-4">
                    <Suspense>
                        <RoiValue isLoading={isLoading} roiValue={roiValue} />
                    </Suspense>
                </div>
            </div>
        </div>
    );
};
