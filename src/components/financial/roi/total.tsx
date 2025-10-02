import { cn } from "@/utils/cn";

import { Skeleton } from "@/components/ui/skeleton";

interface TotalProps {
    title: string;
    value: number;
    className: string;
    isLoading: boolean;
}

/**
 * Component displayed in the investment section that contains the investment and return values.
 * @param title - Title of the total value
 * @param value - Total value
 * @param className - Class name for the total value
 * @param isLoading - If the data is loading
 */
export const Total = ({ className, title, value, isLoading }: TotalProps) => {
    return (
        <div className="flex flex-wrap items-center gap-4 md:flex-nowrap">
            {isLoading ? (
                <Skeleton className="h-8 w-24" />
            ) : (
                <div
                    className={cn(
                        "flex items-center justify-center rounded-full px-2 py-1.5 font-bold leading-tight",
                        className,
                    )}
                >
                    {`R$ ${value.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                </div>
            )}
            <span className="text-md font-normal text-custom-gray-300">{title}</span>
        </div>
    );
};
