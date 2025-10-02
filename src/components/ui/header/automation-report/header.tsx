import { DateInformation } from "@/components/ui/header/operational/dateInformation";
import { UnitInformation } from "@/components/ui/header/operational/unit-information";
// import { EquipmentInformation } from "../operational/equipmentInformation";

export const AutomationReportHeader = () => {
    return (
        <>
            <div className="flex h-px w-full flex-none bg-custom-gray-400 lg:h-10 lg:w-px" />
            <div className="flex w-full flex-col items-center justify-between gap-6 md:flex-row md:gap-0">
                <UnitInformation />
                {/* <EquipmentInformation disabled={false} /> */}
                <DateInformation />
            </div>
        </>
    );
};
