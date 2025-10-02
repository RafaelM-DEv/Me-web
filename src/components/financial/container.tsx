import Image from "next/image";

import { Data } from "@/utils/hooks/useGetFinancialData";

import { Skeleton } from "../ui/skeleton";

import { HoldingMoney } from "@/assets/icons/holding-money";

interface ContainerProps extends Data {
    testId: string;
    title: string;
    description: string;
    icon: string;
    consumptionCard?: boolean;
    isLoading?: boolean;
}

/**
 * Function that will format a number to a string with a specific number of decimals.
 */
const formatNumber = (num: number, decimals: number) => num?.toFixed(decimals).replace(".", ",").replace("-", "");

/**
 * Function that will format the reduction text based on the positive ROI and the type of the card.
 * @param positiveRoi - If the ROI is positive
 * @param reduction - Reduction value
 * @param economyPerHour - Economy per hour
 * @param consumptionCard - If the card is a consumption card
 */
const formatReductionText = (
    positiveRoi: boolean,
    reduction: number,
    economyPerHour: number,
    consumptionCard: boolean,
) => {
    if (!consumptionCard) {
        return `${positiveRoi ? "Redução" : "Aumento"} de ${positiveRoi ? "-" : "+"}${formatNumber(
            reduction,
            1,
        )} hs dia/máquina`;
    } else {
        return `${positiveRoi ? "Economia" : "Custo"} de ${formatNumber(economyPerHour, 2)}L/h`;
    }
};

/**
 * Container component that will display the data of the financial section.
 * @param testId - Test id of the component
 * @param description - Description of the card
 * @param icon - Icon of the card
 * @param title - Title of the card
 * @param roiValue - ROI value
 * @param currentGoalValue - Current goal value
 * @param goal - Goal value
 * @param recovery - Recovery value
 * @param reductionControl - Reduction control value
 * @param reduction - Reduction value
 * @param economyPerHour - Economy per hour value
 * @param emission - Emission value
 * @param totalEconomy - Total economy value
 * @param isLoading - If the component is loading
 * @param consumptionCard - If the card will be displayed as the consumption card
 */
export const Container = ({
    testId,
    description,
    icon,
    title,
    roiValue,
    currentGoalValue,
    goal,
    recovery,
    reductionControl,
    reduction,
    economyPerHour,
    emission,
    totalEconomy,
    isLoading,
    consumptionCard = false,
}: ContainerProps) => {
    const positiveRoi = roiValue >= 0;

    const roiColors = {
        fill: positiveRoi ? "fill-custom-blue-500" : "fill-custom-red",
        text: positiveRoi ? "text-custom-blue-500" : "text-custom-red",
        bg: positiveRoi ? "bg-custom-blue-500/10" : "bg-custom-red/10",
    };

    const textColor = positiveRoi ? "text-custom-green" : "text-custom-red";

    const reductionControlText = formatReductionText(positiveRoi, reduction, economyPerHour ?? 0, consumptionCard);

    if (isLoading) {
        return <Skeleton className="h-full min-h-[210px] w-full" />;
    }

    return (
        <div
            data-testid={testId}
            className="flex h-full w-full flex-col items-start justify-between gap-4 rounded-2xl bg-white p-4"
        >
            {/* Header */}
            <div className="flex w-full items-center justify-between">
                <div className="flex flex-1 items-center gap-4">
                    {/* Icon */}
                    <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg bg-custom-gray-500/10">
                        <Image alt={icon} src={icon} priority className="h-auto w-auto" />
                    </div>

                    {/* Title and Description*/}
                    <div className="align-start flex flex-col gap-0.5 overflow-hidden md:max-h-10">
                        <h1
                            title={title}
                            className="line-clamp-1  text-base font-bold leading-tight text-custom-blue-900 md:w-auto"
                        >
                            {title}
                        </h1>
                        <p
                            title={description}
                            className="line-clamp-1 text-xs font-normal leading-tight text-custom-gray-500 md:w-auto"
                        >
                            {description}
                        </p>
                    </div>
                </div>

                {/* ROI */}
                <div className={`flex items-center justify-center gap-2 rounded-full ${roiColors.bg} px-2 py-1.5`}>
                    <span className={`text-sm font-normal ${roiColors.text} leading-tight`}>ROI</span>
                    <HoldingMoney svgClassName="h-4 w-4" pathClassName={roiColors.fill} />
                    <span className={`font-sm font-bold ${roiColors.text} leading-tight`}>{roiValue.toFixed(0)}</span>
                </div>
            </div>

            <div className="flex h-px w-full flex-none bg-custom-gray-300" />

            <div className="flex w-full flex-wrap items-center justify-center gap-8 p-4">
                <div className="flex flex-col items-center gap-1">
                    <h1 className={`text-xl font-bold ${textColor} leading-tight`}>
                        {`${positiveRoi ? "-" : "+"}${
                            !consumptionCard
                                ? reductionControl?.toFixed(1).replace(".", ",").replace("-", "")
                                : reduction?.toFixed(1).replace(".", ",").replace("-", "")
                        }%`}
                    </h1>
                    <span className="text-xs font-normal text-custom-gray-500">Redução</span>
                </div>

                <div className="h-7 w-px flex-none bg-custom-gray-300" />

                <div className="flex flex-col items-center gap-1">
                    <h1 className={`text-xl font-bold ${textColor} leading-tight`}>
                        {`${currentGoalValue?.toFixed(1).replace(".", ",")}${!consumptionCard ? "h" : "L/h"}`}
                    </h1>
                    <span className="text-xs font-normal text-custom-gray-500">
                        {`${goal?.toFixed(1).replace(".", ",")}${!consumptionCard ? "h" : "L/h"} meta`}
                    </span>
                </div>

                {consumptionCard && (
                    <>
                        <div className="h-7 w-px flex-none bg-custom-gray-300" />

                        <div className="flex flex-col items-center gap-1">
                            <h1 className={`text-xl font-bold ${textColor} leading-tight`}>
                                {`
                                    ${positiveRoi ? "-" : "+"}${emission
                                        ?.toFixed(2)
                                        .replace(".", ",")
                                        .replace("-", "")}kg
                                `}
                            </h1>
                            <span className="text-xs font-normal text-custom-gray-500">Emissão de CO₂</span>
                        </div>
                    </>
                )}
            </div>

            <div className="flex w-full items-center justify-between">
                <h2
                    title={reductionControlText}
                    className={`
                        line-clamp-1
                        text-xs
                        font-normal
                        leading-tight
                        ${positiveRoi ? "text-custom-gray-500" : "text-custom-red"}

                    `}
                >
                    {reductionControlText}
                </h2>

                <div className="flex items-center gap-1">
                    <span className="text-xs font-normal leading-tight text-custom-gray-500">
                        {!consumptionCard
                            ? positiveRoi
                                ? "Redução total"
                                : "Aumento total"
                            : positiveRoi
                              ? "Economia total"
                              : "Custo total"}
                    </span>

                    <h2 className={`text-xs font-semibold leading-tight ${textColor}`}>
                        {`${positiveRoi ? "-" : "+"}${
                            !consumptionCard
                                ? recovery?.toFixed(2).replace(".", ",").replace("-", "")
                                : totalEconomy?.toFixed(2).replace(".", ",").replace("-", "")
                        }${!consumptionCard ? "h" : "L"}`}
                    </h2>
                </div>
            </div>
        </div>
    );
};
