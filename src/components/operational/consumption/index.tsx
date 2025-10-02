import { Content } from "./content";
import { Container } from "../../ui/container";

import ConsumptionIcon from "@/assets/consumption.svg";

/**
 * Consumption component.
 */
export const Consumption = () => {
    return (
        <Container
            testId="consumption"
            title="Insumos"
            description="Consumo de combustível"
            icon={ConsumptionIcon}
            haveDivider
            className="lg:h-[606px] lg:w-1/2 xl:h-full xl:w-full"
        >
            <div className="flex h-full w-full items-center justify-between md:gap-4">
                <Content />
            </div>
        </Container>
    );
};
