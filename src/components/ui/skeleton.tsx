import { cn } from "@/utils/cn";

/**
 * Skeleton component that will be displayed when the data is loading.
 */
export const Skeleton = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
    return <div className={cn("h-full w-full animate-pulse rounded-2xl bg-slate-300", className)} {...props} />;
};
