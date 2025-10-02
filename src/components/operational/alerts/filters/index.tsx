import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { Harvester, Tractor, Truck } from "@/assets/icons";

import { Sensor } from "@/utils/hooks/useRefetchAlerts";
import { EquipmentType, IconProps } from "@/utils/types";

import { Button } from "./button";
import { FiltersPopoverProps } from "./../filtersPopover";

import { deleteSensor } from "../delete-sensor";
import { deleteEquipment } from "../delete-equipment";

type FiltersProps = FiltersPopoverProps;

type FilteredFilters = {
    value: string;
    label?: string;
    icon?: React.FC<IconProps>;
};

/**
 * Get the filters that are going to be displayed.
 * @param sensors_alert - Sensors active in the search params.
 * @param equipments_alert - Equipments active in the search params.
 * @param sensors - Sensors for the alerts.
 */
const getHandledFilters = (sensors_alert: string, equipments_alert: string, sensors: Sensor[]) => {
    const filters: FilteredFilters[] = [];

    sensors.forEach((sensor) => {
        if (sensors_alert.includes(sensor.value)) {
            filters.push({ value: sensor.value, label: sensor.label });
        }
    });

    const equipments = [
        { value: "harvester", icon: Harvester },
        { value: "truck", icon: Truck },
        { value: "tractor", icon: Tractor },
    ];

    equipments.forEach((equipment) => {
        if (equipments_alert.includes(equipment.value || "")) {
            filters.push({ icon: equipment.icon, value: equipment.value });
        }
    });

    return filters;
};

/**
 * Filters active in the alerts.
 * @param sensors - Sensors for the alerts.
 */
export const Filters = ({ sensors }: FiltersProps) => {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const sensors_alert = searchParams.get("sensors_alert") || "all";
    const equipments_alert = searchParams.get("equipments_alert") || "all";

    const filters = useMemo(
        () => getHandledFilters(sensors_alert, equipments_alert, sensors),
        [sensors_alert, equipments_alert, sensors],
    );

    const handleDelete = useCallback(
        (isSensor: boolean, value: string) => {
            return isSensor
                ? () =>
                      deleteSensor({
                          pathname,
                          router,
                          searchParams,
                          sensor: value,
                          sensors,
                          sensors_alert,
                      })
                : () =>
                      deleteEquipment({
                          equipments_alert,
                          searchParams,
                          router,
                          pathname,
                          type: value as EquipmentType,
                      });
        },
        [pathname, router, searchParams, sensors, sensors_alert, equipments_alert],
    );

    if (sensors_alert === "all" && equipments_alert === "all") return null;

    return (
        <div
            className="
            flex
                h-14
                w-full
                items-center
                gap-4
                overflow-y-hidden
                overflow-x-scroll
                scrollbar
                scrollbar-thumb-custom-gray-500/10
                scrollbar-thumb-rounded-full
                scrollbar-h-[6px]
            "
        >
            {filters.map((filter, index) => (
                <Button
                    key={index}
                    text={filter.label}
                    icon={filter.icon}
                    handleDelete={handleDelete(!!filter.label, filter.value)}
                />
            ))}
        </div>
    );
};
