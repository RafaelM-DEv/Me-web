import { HoldingMoney } from "@/assets/icons/holding-money";

import { Skeleton } from "@/components/ui/skeleton";

interface RoiValueProps {
    isLoading: boolean;
    roiValue: number;
}

/**
 
Component that displays the ROI value in the investment.
We needed to create this component to use the Suspense component to fix the use of useSearchParams hook.
*/
export const RoiValue = ({ isLoading, roiValue }: RoiValueProps) => {
    return (
        <>
            <HoldingMoney svgClassName="h-6 w-6 fill-custom-blue-500" />
            {isLoading ? (
                <Skeleton className="h-6 w-[72px]" />
            ) : (
                <span className="text-2xl font-bold leading-none text-custom-blue-500">{roiValue.toFixed(0)}x</span>
            )}
        </>
    );
};
