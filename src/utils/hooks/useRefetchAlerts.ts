import { useState, useEffect, Dispatch, SetStateAction, useRef, useCallback } from "react";

import { useSearchParams } from "next/navigation";

import { api } from "@/lib/api";
import { EquipmentType } from "../types";

import { toast, useToast } from "@/components/ui/use-toast";

type AlertType = "warning" | "danger";
type UnitType = "%" | "km/h" | "°C" | "rpm" | "psi" | "bar" | "";

export interface Alerts {
    title: string;
    value: number;
    unit: UnitType;
    date: string;
    type: AlertType;
    equipmentCode: number;
    equipmentType: EquipmentType;
}

export interface Sensor {
    label: string;
    value: string;
}

export interface AlertsData {
    sensors: Sensor[];
    alerts: Alerts[];
}

interface Params {
    equipment_type: EquipmentType | null;
    unit_id: string | null;
}

interface PostData {
    equipmentsType: EquipmentType[];
    sensors: string[];
}

interface FetcherProps {
    setData: Dispatch<SetStateAction<AlertsData | null>>;
    setIsLoading: Dispatch<SetStateAction<boolean>>;
    toast: typeof toast;
    params: Params;
    postData: PostData;
}

/**
 * Request the alert's data from API.
 * @param setData - Set the data state.
 * @param setIsLoading - Set the loading state.
 * @param toast - Toast hook.
 * @param params - Request params.
 * @param postData - Post data.
 */
const fetcher = async ({ setData, setIsLoading, toast, params, postData }: FetcherProps) => {
    try {
        const response = await api.post("/alerts", postData, { params: { ...params } });

        const { data } = response.data;

        setData(data);

        setIsLoading(false);
    } catch (error) {
        toast({
            title: "Ops, algo deu errado.",
            description: "Não foi possível carregar os dados. Tente novamente mais tarde.",
            className: "bg-red-500 text-white",
            duration: 9000,
        });
    }
};

/**
 * Hook to get alerts from API.
 */
export const useRefetchAlerts = () => {
    const isInitialFetch = useRef(true);
    const intervalId = useRef<NodeJS.Timeout | null>(null);
    const prevParams = useRef<Params | null>(null); // Store previous params
    const prevPostData = useRef<PostData | null>(null); // Store previous postData

    const [isLoading, setIsLoading] = useState(true);
    const [data, setData] = useState<AlertsData | null>(null);

    const { toast } = useToast();
    const searchParams = useSearchParams();

    const unit_id = searchParams.get("unit_id");
    const sensors_alert = searchParams.get("sensors_alert");
    const equipment_type = searchParams.get("equipment_type");
    const equipments_alert = searchParams.get("equipments_alert");

    const params = {
        unit_id: unit_id || "115",
        equipment_type: (equipment_type as EquipmentType) || "harvester",
    };

    const handlePostData = () => {
        const defaultSensors = !sensors_alert || sensors_alert === "all";
        const defaultEquipmentsType = !equipments_alert || equipments_alert === "all";

        const sensors = defaultSensors ? [] : sensors_alert.split(",");
        const equipmentsType = defaultEquipmentsType
            ? ([] as EquipmentType[])
            : (equipments_alert.split(",") as EquipmentType[]);

        const postData = {
            sensors,
            equipmentsType,
        };

        return postData;
    };

    const postData = handlePostData();

    const fetcherCallback = useCallback(async () => {
        await fetcher({ setData, setIsLoading, toast, params, postData });
    }, [params, postData]);

    useEffect(() => {
        if (intervalId.current) {
            clearInterval(intervalId.current);
        }

        intervalId.current = setInterval(fetcherCallback, 10000); // Set interval here

        return () => {
            if (intervalId.current) {
                clearInterval(intervalId.current);
            }
        };
    }, [fetcherCallback]);

    useEffect(() => {
        if (isInitialFetch.current) {
            fetcherCallback();
            isInitialFetch.current = false;
        } else {
            // Check if params or postData have changed
            if (
                JSON.stringify(params) !== JSON.stringify(prevParams.current) ||
                JSON.stringify(postData) !== JSON.stringify(prevPostData.current)
            ) {
                setIsLoading(true); // Set loading state
                fetcherCallback(); // Call fetcherCallback when params or postData change
            }
        }

        // Update previous params and postData
        prevParams.current = params;
        prevPostData.current = postData;
    }, [fetcherCallback, params, postData]);

    return { data, isLoading };
};
