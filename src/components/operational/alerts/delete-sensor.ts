import { ReadonlyURLSearchParams } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

import { Sensor } from "@/utils/hooks/useRefetchAlerts";
import { createQueryString } from "@/utils/createQueryString";

export type DeleteSensorParams = {
    sensors_alert: string | null;
    sensor: string;
    sensors: Sensor[];
    searchParams: ReadonlyURLSearchParams;
    router: AppRouterInstance;
    pathname: string;
};

/**
 * Delete the sensor from the filters
 * @param sensors_alert - Sensors alert
 * @param searchParams - Search Params
 * @param router - Router instance
 * @param pathname - Pathname
 * @param sensor - Sensor
 * @param sensors - Sensors list
 */
export const deleteSensor = ({
    pathname,
    router,
    searchParams,
    sensor,
    sensors,
    sensors_alert,
}: DeleteSensorParams) => {
    if (sensors_alert === "all") {
        const resetSensors = sensors
            .filter((s) => s.value !== sensor)
            .map((sensor) => sensor.value)
            .join(",");

        const params = createQueryString(searchParams, "sensors_alert", resetSensors);

        router.push(pathname + "?" + params);
    } else {
        const filteredSensors = sensors_alert
            ?.split(",")
            .filter((sensor_alert) => sensor_alert !== sensor)
            ?.join(",");

        const params = createQueryString(searchParams, "sensors_alert", filteredSensors || "all");
        router.push(pathname + "?" + params);
    }
};
