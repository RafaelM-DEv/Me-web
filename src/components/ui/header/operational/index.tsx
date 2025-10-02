import { DateInformation } from "./dateInformation";
import { UnitInformation } from "./unit-information";
// import { EquipmentInformation } from "./equipmentInformation";

export const Operational = () => {
    return (
        <>
            <div className="flex h-px w-full flex-none bg-custom-gray-400 lg:h-10 lg:w-px" />
            <div className="flex w-full flex-col items-center justify-between gap-6 md:flex-row md:gap-0">
                <UnitInformation />
                {/* <EquipmentInformation />  Commented because its not functional yet */}
                <DateInformation />
            </div>
        </>
    );
};
