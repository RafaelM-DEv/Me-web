import { Content } from "./content";
import { Container } from "../../ui/container";
import { NavigateButton } from "../navigate-button";

import EfficiencyIcon from "@/assets/efficiency.svg";

/**
 * Efficiency component.
 */
export const Efficiency = () => {
    return (
        <Container
            testId="efficiency"
            title="Eficiência"
            description="Totais dos horímetros da operação"
            icon={EfficiencyIcon}
            additionalContent={<NavigateButton link="http://ag4.wolk.com.br/report_harvester_telemetry" />}
        >
            <div className="grid h-full w-full grid-cols-1 items-center justify-between gap-4 sm:grid-cols-2 lg:flex">
                <Content />
            </div>
        </Container>
    );
};
