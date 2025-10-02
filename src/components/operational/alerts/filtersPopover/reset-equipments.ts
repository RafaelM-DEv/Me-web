import { ReadonlyURLSearchParams } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

import { createQueryString } from "@/utils/createQueryString";

/**
 * Reset the equipments filters
 * @param searchParams - Search Params
 * @param router - Router instance
 * @param pathname - Pathname
 */
export const resetEquipments = (searchParams: ReadonlyURLSearchParams, router: AppRouterInstance, pathname: string) => {
    const params = createQueryString(searchParams, "equipments_alert", "all");

    router.push(pathname + "?" + params);
};
