import { DatePicker } from "./date-picker";

/**
 * Component that shows the date that the page's is being displayed.
 */
export const DateInformation = () => {
    return (
        <div className="flex items-center gap-4">
            <p className="flex-none text-sm font-normal text-custom-blue-700">Data de exibição</p>
            <DatePicker />
        </div>
    );
};
