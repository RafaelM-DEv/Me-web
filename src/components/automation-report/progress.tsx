import { Skeleton } from "@/components/ui/skeleton";
import { CardWrapper } from "@/components/ui/card-wrapper";
import { CircularProgress } from "@/components/ui/circular-progress";

interface Props {
    isLoading: boolean;
    value: number;
    title: string;
}

export const ProgressAutomation = ({ isLoading, value, title }: Props) => {
    return (
        <CardWrapper title={title}>
            <div className="flex h-full w-full flex-col items-center justify-between">
                <CircularProgress isLoading={isLoading} progress={value} resetAnimation={false} suffix="" />
                <div className="flex w-full items-center justify-center gap-1 py-2">
                    {!isLoading ? (
                        <>
                            <p className="text-xs font-normal leading-tight text-custom-gray-500">Total</p>
                        </>
                    ) : (
                        <Skeleton className="h-4 w-28 rounded-md" />
                    )}
                </div>
            </div>
        </CardWrapper>
    );
};
