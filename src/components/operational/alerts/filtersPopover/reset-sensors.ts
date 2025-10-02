import { ReadonlyURLSearchParams } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

import { createQueryString } from "@/utils/createQueryString";

/**
 * Reset the sensors filters
 * @param searchParams - Search Params
 * @param router - Router instance
 * @param pathname - Pathname
 */
export const resetSensors = (searchParams: ReadonlyURLSearchParams, router: AppRouterInstance, pathname: string) => {
    const params = createQueryString(searchParams, "sensors_alert", "all");

    router.push(pathname + "?" + params);
};
