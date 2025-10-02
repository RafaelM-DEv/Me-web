"use client";

import { useCallback } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { Category, colorsMap } from ".";
import { createQueryString } from "@/utils/createQueryString";

import { Switch } from "@/components/ui/switch";

interface CustomSwitchProps {
    category: Category;
}

/**
 * Custom switch component that handle if the category line will be displayed in the chart.
 * @param category - Category type
 */
export const CustomSwitch = ({ category }: CustomSwitchProps) => {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const defaultCategories = Object.keys(colorsMap);

    const categoryParams = searchParams.get("categories") || "all";

    const handleSwitchToggle = useCallback(
        (value: boolean) => {
            let params;

            if (value) {
                params = createQueryString(searchParams, "categories", categoryParams.concat("," + category));
            } else {
                if (categoryParams === "all") {
                    const filteredDefaultCategories = defaultCategories
                        .filter((defaultCategory) => defaultCategory !== category)
                        .join(",");

                    params = createQueryString(searchParams, "categories", filteredDefaultCategories);
                } else {
                    const filteredCategories = categoryParams
                        ?.split(",")
                        .filter((categoryParam) => categoryParam !== category)
                        ?.join(",");

                    params = createQueryString(searchParams, "categories", filteredCategories || "all");
                }
            }

            router.push(pathname + "?" + params, { scroll: false });
        },
        [categoryParams, category],
    );

    const isChecked = categoryParams === "all" || categoryParams.includes(category);

    return (
        <Switch
            defaultChecked={isChecked}
            checked={isChecked}
            onCheckedChange={handleSwitchToggle}
            className="h-[14px] w-5 rounded-lg"
            thumbClassName="data-[state=checked]:translate-x-[8.5px] h-1.5 w-1.5 data-[state=unchecked]:translate-x-0.5"
        />
    );
};
