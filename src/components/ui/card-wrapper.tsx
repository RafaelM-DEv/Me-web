import { ReactNode } from "react";

interface CardWrapperProps {
    title: string;
    children: ReactNode;
}

/**
 * Card wrapper component that contain the style of the cards.
 * @param title - Title of the card.
 * @param children - Data that will be displayed in the card.
 */
export const CardWrapper = ({ title, children }: CardWrapperProps) => {
    return (
        <div
            className="
                flex
                h-[200px]
                w-full
                flex-col
                items-start
                gap-2
                rounded-2xl
                border
                border-custom-gray-300
                bg-custom-gray-200
                p-2
                lg:h-full
            "
        >
            <h1 className="p-2 text-sm font-semibold leading-tight text-custom-gray-700">{title}</h1>
            <div className="flex h-px w-full flex-none bg-custom-gray-300" />
            {children}
        </div>
    );
};
