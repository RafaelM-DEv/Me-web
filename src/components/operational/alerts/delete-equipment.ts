import { ReadonlyURLSearchParams } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

import { EquipmentType } from "@/utils/types";
import { createQueryString } from "@/utils/createQueryString";

export type DeleteEquipmentParams = {
    equipments_alert: string | null;
    searchParams: ReadonlyURLSearchParams;
    router: AppRouterInstance;
    pathname: string;
    type: EquipmentType;
};

/**
 * Delete the equipment from the filters
 * @param equipments_alert - Equipments alert
 * @param searchParams - Search Params
 * @param router - Router instance
 * @param pathname - Pathname
 * @param type - Equipment type
 */
export const deleteEquipment = ({ equipments_alert, searchParams, router, pathname, type }: DeleteEquipmentParams) => {
    if (equipments_alert === "all") {
        const defaultEquipments = ["harvester", "truck", "tractor"].filter((equipment) => equipment !== type).join(",");

        const params = createQueryString(searchParams, "equipments_alert", defaultEquipments);

        router.push(pathname + "?" + params);
    } else {
        const filteredEquipments = equipments_alert
            ?.split(",")
            .filter((equipment) => equipment !== type)
            ?.join(",");

        const params = createQueryString(searchParams, "equipments_alert", filteredEquipments || "all");

        router.push(pathname + "?" + params);
    }
};
