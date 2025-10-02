import { Category } from ".";
import { CustomSwitch } from "./custom-switch";

export interface CurrentDayProps {
    color: string;
    label: string;
    value: number;
    goal: number;
    category: Category;
}

/**
 * Current day component that displays the current day's return data
 * @param color - Category color
 * @param label - Category label
 * @param value - Category value
 * @param goal - Category goal
 * @param category - Category type
 */
export const CurrentDay = ({ color, label, value, goal, category }: CurrentDayProps) => {
    return (
        <div className="flex w-full items-center justify-between gap-4">
            <CustomSwitch category={category} />

            <div className="flex flex-1 flex-col items-start justify-start gap-0.5">
                <div className="flex items-center gap-2">
                    <div className="h-2 w-2 flex-none rounded-full" style={{ background: color }} />
                    <h1 className="text-sm font-semibold text-custom-blue-900">{label}</h1>
                </div>
                <span className="text-xs font-normal text-custom-gray-500">{`Meta R$${goal.toLocaleString("pt-BR", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                })}/h`}</span>
            </div>

            <span className={`text-sm font-bold ${value >= 0 ? "text-custom-blue-900" : "text-custom-red"}`}>
                {`R$ ${value.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
            </span>
        </div>
    );
};
