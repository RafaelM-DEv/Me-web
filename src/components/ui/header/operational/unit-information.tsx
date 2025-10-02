"use client";

import { useQuery } from "@tanstack/react-query";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { Factory } from "lucide-react";

import { api } from "@/lib/api";
import { createQueryString } from "@/utils/createQueryString";

import { Skeleton } from "../../skeleton";
import { Select, SelectContent, SelectTrigger, SelectValue, SelectItem } from "../../select";

interface Unit {
    name: string;
    code: number;
}

interface GetUnitsResponse {
    data: Unit[];
}

const getUnitsRequest = async () => {
    const response = await api.get<GetUnitsResponse>("/analytics/units");

    const { data } = response.data;

    return data;
};

/**
 * Component that displays the unit that the page's content will display.
 */
export const UnitInformation = () => {
    const { data: units = [], isLoading } = useQuery(["units"], getUnitsRequest);

    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const unit_id = searchParams.get("unit_id");

    const handleChange = (value: string) => {
        const params = createQueryString(searchParams, "unit_id", value);

        router.push(pathname + "?" + params);
    };

    return (
        <div className="flex items-center gap-4">
            <h1 className="text-sm font-normal text-custom-blue-700">Unidade</h1>
            <Select onValueChange={handleChange} defaultValue={unit_id || "115"}>
                <SelectTrigger className="h-10 w-[200px] rounded-lg border-custom-gray-500 px-3 hover:border-black focus:ring-custom-gray-500 disabled:hover:border-custom-gray-500">
                    <div className="flex flex-none items-center justify-start gap-3">
                        <Factory className="h-4 w-4 fill-custom-gray-500 text-custom-gray-500" />
                        <div className="line-clamp-1 w-32 text-start">
                            {!isLoading ? (
                                <SelectValue placeholder="Unidade" />
                            ) : (
                                <Skeleton className="h-4 w-28 rounded-sm" />
                            )}
                        </div>
                    </div>
                </SelectTrigger>
                <SelectContent>
                    {units.map((unit) => (
                        <SelectItem key={unit.code} value={unit.code.toString()}>
                            {unit.name}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    );
};
