import { useCallback, useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { Harvester, Tractor, Truck } from "@/assets/icons";

import { resetSensors } from "./reset-sensors";
import { resetEquipments } from "./reset-equipments";
import { createQueryString } from "@/utils/createQueryString";

import { FiltersPopoverProps } from ".";
import { FilterSwitch } from "./filter-switch";
import { deleteSensor } from "../delete-sensor";
import { EquipmentSwitch, EquipmentSwitchProps } from "./equipment-switch";

type ContentProps = FiltersPopoverProps;

/**
 * Content of the filters popover.
 * @param sensors - Sensors for the alerts.
 */
export const Content = ({ sensors }: ContentProps) => {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const sensors_alert = searchParams.get("sensors_alert") || "all";
    const equipments_alert = searchParams.get("equipments_alert") || "all";

    const calculateFilters = () => {
        if (equipments_alert === "all" && sensors_alert === "all") return 12;
        if (equipments_alert === "all" && sensors_alert !== "all") return sensors_alert.split(",").length + 3;
        if (equipments_alert !== "all" && sensors_alert === "all") return equipments_alert.split(",").length + 9;
        if (equipments_alert !== "all" && sensors_alert !== "all")
            return equipments_alert.split(",").length + sensors_alert.split(",").length;
    };

    const filters = calculateFilters();

    const equipments: EquipmentSwitchProps[] = [
        {
            icon: Harvester,
            type: "harvester",
            isChecked: equipments_alert === "all" ? true : equipments_alert.includes("harvester"),
        },
        {
            icon: Tractor,
            type: "tractor",
            isChecked: equipments_alert === "all" ? true : equipments_alert.includes("tractor"),
        },
        {
            icon: Truck,
            type: "truck",
            isChecked: equipments_alert === "all" ? true : equipments_alert.includes("truck"),
        },
    ];

    const handleAllEquipments = useCallback(
        (value: boolean) => {
            if (value) {
                resetEquipments(searchParams, router, pathname);
            } else {
                const params = createQueryString(searchParams, "equipments_alert", "harvester");

                router.push(pathname + "?" + params);
            }
        },
        [searchParams],
    );

    const handleAllSensors = useCallback(
        (value: boolean) => {
            if (value) {
                resetSensors(searchParams, router, pathname);
            } else {
                const params = createQueryString(searchParams, "sensors_alert", "speed");

                router.push(pathname + "?" + params);
            }
        },
        [searchParams],
    );

    const handleSensorsClick = useCallback(
        (value: boolean, sensor: string) => {
            if (value) {
                let handledSensors = sensors_alert || "";
                if (!handledSensors.includes(sensor)) {
                    handledSensors = handledSensors ? handledSensors.concat("," + sensor) : sensor;
                }

                const params = createQueryString(searchParams, "sensors_alert", handledSensors);

                router.push(pathname + "?" + params);
            } else {
                deleteSensor({ pathname, router, searchParams, sensor, sensors, sensors_alert });
            }
        },
        [searchParams],
    );

    useEffect(() => {
        if (sensors_alert.split(",").length === sensors.length) {
            const params = createQueryString(searchParams, "sensors_alert", "all");
            router.push(pathname + "?" + params);
        }

        if (equipments_alert.split(",").length === equipments.length) {
            const params = createQueryString(searchParams, "equipments_alert", "all");
            router.push(pathname + "?" + params);
        }
    }, [searchParams]);

    return (
        <>
            <div className="flex items-start justify-start gap-2 border-b border-custom-gray-400 p-4">
                <h1 className="text-sm font-bold text-custom-blue-900">Filtros</h1>
                <div className="-mt-0.5 rounded-full bg-custom-blue-500 px-2">
                    <span className="text-xs font-semibold text-white">{filters}</span>
                </div>
            </div>
            <div
                className="
                    mr-2
                    flex
                    max-h-[409px]
                    flex-col
                    gap-2
                    overflow-y-scroll
                    p-2
                    pt-0
                    scrollbar
                    scrollbar-thumb-custom-gray-500/10
                    scrollbar-thumb-rounded-full
                    scrollbar-w-[6px]
                "
            >
                <FilterSwitch
                    label="Selecionar todos os equipamentos"
                    isChecked={equipments_alert === "all"}
                    onCheckedChange={(value) => handleAllEquipments(value)}
                />

                <div className="flex w-full items-center justify-between gap-2">
                    {equipments.map((equipment, index) => (
                        <EquipmentSwitch key={index} {...equipment} />
                    ))}
                </div>

                <FilterSwitch
                    label="Selecionar todos os sensores"
                    isChecked={sensors_alert === "all"}
                    onCheckedChange={(value) => handleAllSensors(value)}
                />

                {sensors.map((sensor, index) => (
                    <FilterSwitch
                        key={index}
                        label={sensor.label}
                        isSensor
                        isChecked={sensors_alert === "all" || sensors_alert.includes(sensor.value)}
                        onCheckedChange={(value) => handleSensorsClick(value, sensor.value)}
                    />
                ))}
            </div>
        </>
    );
};
