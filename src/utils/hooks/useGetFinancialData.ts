import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";

import { format } from "date-fns";

import { api } from "@/lib/api";

interface DailyReturn {
    day: number;
    progress: number;
    value: number;
    isToday: boolean;
}

export interface RoiData {
    investmentPerHour: number;
    returnPerHour: number;
    roiValue: number;
    totalReturn: number;
    estimatedReturn: number;
    currentReturn: number;
    dailyReturn: DailyReturn[];
}

export interface Data {
    roiValue: number;
    goal: number;
    currentGoalValue: number;
    recovery?: number;
    reduction: number;
    reductionControl?: number;
    emission?: number;
    totalEconomy?: number;
    economyPerHour?: number;
}

export interface ChartData {
    label: string;
    value: number;
    goal: number;
}

export interface Chart {
    label: string;
    idleness: ChartData;
    transshipment: ChartData;
    consumption: ChartData;
    operationalStops: ChartData;
    maintenanceTime: ChartData;
}

export type CurrentDay = Omit<Chart, "label">;

export interface ReturnData {
    total: number;
    chart: Chart[];
    currentDay: CurrentDay;
}

export interface FinancialData {
    roi: RoiData;
    idleness: Data;
    transshipment: Data;
    operationalStops: Data;
    maintenanceTime: Data;
    consumption: Data;
    return: ReturnData;
}

interface GetFinancialResponse {
    data: FinancialData;
}

interface RequestParams {
    from: string;
    to: string;
}

/**
 * Request data from API.
 * @param params - Request parameters
 */
const getDataRequest = async (params: RequestParams) => {
    const { from, to } = params;

    const url = `/financial/${from}/${to}`;

    const response = await api.get<GetFinancialResponse>(url);

    const { data } = response.data;

    return data;
};

/**
 * Hook to get financial data from the API.
 * @param shouldRefetch - If the data should be refetched.
 */
export const useGetFinancialData = (shouldRefetch?: boolean) => {
    const searchParams = useSearchParams();

    //TODO: Remover prefix de data
    const now = new Date("2023-10-31 15:00:00");
    now.setDate(now.getDate() - 1);
    const thirtyDaysAgo = new Date(now);
    thirtyDaysAgo.setDate(now.getDate() - 31);

    const from = searchParams.get("from");
    const to = searchParams.get("to");

    const params = {
        from: from || format(thirtyDaysAgo, "yyyy-MM-dd"),
        to: to || format(now, "yyyy-MM-dd"),
    };

    const queryInfo = useQuery({
        queryKey: ["financial"],
        queryFn: () => getDataRequest(params),
        refetchInterval: 1000 * 60 * 60,
    });

    useEffect(() => {
        if ((from || to) && shouldRefetch) {
            queryInfo.refetch();
        }
    }, [from, to]);

    return {
        ...queryInfo,
    };
};
