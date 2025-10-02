import { Content } from "./content";
import { Container } from "../../ui/container";
import { NavigateButton } from "../navigate-button";

import OnlineIcon from "@/assets/online.svg";

/**
 * Online equipments component.
 */
export const OnlineEquipments = () => {
    return (
        <Container
            testId="online-equipments"
            title="Máquinas online"
            description="Quantitativo de máquinas online"
            icon={OnlineIcon}
            className="md:max-h-[121px]"
            additionalContent={<NavigateButton link="http://ag4.wolk.com.br/map" />}
        >
            <Content />
        </Container>
    );
};
