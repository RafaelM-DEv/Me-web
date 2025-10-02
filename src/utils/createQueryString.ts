import { ReadonlyURLSearchParams } from "next/navigation";

/**
 * Create a query string in the URL.
 * @param searchParams - Search params.
 * @param name - Param name.
 * @param value - Param value.
 */
export const createQueryString = (searchParams: ReadonlyURLSearchParams, name: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(name, value);

    return params.toString();
};
