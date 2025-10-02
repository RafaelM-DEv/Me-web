import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";

import { format } from "date-fns";

import { api } from "@/lib/api";
import { EquipmentType, RequestParams } from "@/utils/types";

type Response<T> = {
    data: T;
};

interface UseGetDataParams {
    url: string;
    refetchInterval: number;
}

/**
 * Request data from API.
 * @param params - Request params.
 * @param url - API endpoint.
 */
const getDataRequest = async <T>(params: RequestParams, url: string) => {
    const response = await api.get<Response<T>>(url, { params: { ...params } });

    const { data } = response.data;

    return data;
};

/**
 * Hook to get data from API.
 * @param url - API endpoint.
 */
export const useGetData = <T>({ url, refetchInterval }: UseGetDataParams) => {
    const [forceLoading, setForceLoading] = useState(false);

    const searchParams = useSearchParams();

    const date = searchParams.get("date");
    const unit_id = searchParams.get("unit_id");
    const equipment_type = searchParams.get("equipment_type");

    const params = {
        date: date || format(new Date(), "dd/MM/yyyy"),
        equipment_type: (equipment_type as EquipmentType) || "harvester",
        unit_id: unit_id || "115",
    };

    const queryKey = url.split("/")[1];

    const queryInfo = useQuery({
        queryKey: [queryKey],
        queryFn: () => getDataRequest<T>(params, url),
        refetchInterval: refetchInterval,
        onSuccess: () => {
            setForceLoading(false);
        },
    });

    useEffect(() => {
        if (date || unit_id || equipment_type) {
            setForceLoading(true);
            queryInfo.refetch();
        }
    }, [date, unit_id, equipment_type]);

    return {
        ...queryInfo,
        isLoading: queryInfo.isLoading || forceLoading,
    };
};
