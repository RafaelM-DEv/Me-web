import { X } from "lucide-react";

import { IconProps } from "@/utils/types";

export interface ButtonProps {
    text?: string;
    icon?: React.FC<IconProps>;
    handleDelete: () => void;
}

/**
 * Button component for the active filter.
 * @param icon - Icon of the filter.
 * @param text - Text of the filter.
 * @param handleDelete - Function to delete the filter from the alerts.
 */
export const Button = ({ icon: Icon, text, handleDelete }: ButtonProps) => {
    return (
        <button
            className="
                flex
                flex-none
                cursor-pointer
                items-center
                gap-2
                rounded-full
                bg-custom-blue-500/10
                px-2
                py-[6px]
                disabled:cursor-not-allowed
                disabled:opacity-50
            "
            onClick={handleDelete}
        >
            {Icon && <Icon pathClassName="fill-custom-blue-600" svgClassName="h-5 w-5" />}
            {text && <span className="text-xs font-normal text-custom-blue-600">{text}</span>}
            <X className="h-3 w-3 text-custom-blue-600" />
        </button>
    );
};
