import { Switch } from "@/components/ui/switch";

interface FilterSwitchProps {
    label: string;
    isChecked: boolean;
    isSensor?: boolean;
    onCheckedChange: (value: boolean) => void;
}

/**
 * Switch component for the filters.
 * @param label - Label of the filter.
 * @param isChecked - If the filter is active.
 * @param isSensor - If the filter is a sensor.
 * @param onCheckedChange - Function to handle the change of the switch.
 */
export const FilterSwitch = ({ label, isChecked, onCheckedChange, isSensor = false }: FilterSwitchProps) => {
    return (
        <div
            className={`
                flex
                w-full
                items-center
                justify-start
                gap-2
                rounded-lg
                p-2
                ${isSensor && isChecked ? "bg-custom-blue-500/10" : "bg-transparent"}
            `}
        >
            <Switch checked={isChecked} onCheckedChange={(value) => onCheckedChange(value)} />
            <span
                className={`
                    text-xs
                    ${isSensor ? "font-semibold" : "font-normal"}
                    ${isSensor && !isChecked ? "text-custom-gray-500" : "text-custom-blue-900"}
                `}
            >
                {label}
            </span>
        </div>
    );
};
