import { Content } from "./content";
import { Container } from "../../ui/container";
import { NavigateButton } from "../navigate-button";

import PerformanceIcon from "@/assets/performance.svg";

/**
 * Performance component.
 */
export const Performance = () => {
    return (
        <Container
            testId="performance"
            title="Desempenho"
            description="Resumo da operação"
            icon={PerformanceIcon}
            additionalContent={<NavigateButton link="http://ag4.wolk.com.br/automation_summary" />}
        >
            <Content />
        </Container>
    );
};
