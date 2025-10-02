import { cn } from "@/utils/cn";
import { IconProps } from "@/utils/types";

export const Online: React.FC<IconProps> = ({ pathClassName, svgClassName }) => {
    const svgClasses = cn(svgClassName);
    const pathClasses = cn(pathClassName);

    return (
        <svg
            width="18"
            height="16"
            viewBox="0 0 18 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={svgClasses}
        >
            <path
                d="M17 0C17.5312 0 18 0.46875 18 1V15.0312C18 15.5625 17.5312 16 17 16C16.4375 16 16 15.5625 16 15V1C16 0.46875 16.4375 0 17 0ZM5 9C5.53125 9 6 9.46875 6 10V15.0312C6 15.5625 5.53125 16 5 16C4.4375 16 4 15.5625 4 15V10C4 9.46875 4.4375 9 5 9ZM1 12C1.53125 12 2 12.4688 2 13V15C2 15.5625 1.46875 16 0.96875 16C0.4375 16 0 15.5625 0 15V13C0 12.4688 0.4375 12 1 12ZM13 3C13.5312 3 14 3.46875 14 4V15.0312C14 15.5625 13.5312 16 13 16C12.4375 16 12 15.5625 12 15V4C12 3.46875 12.4375 3 13 3ZM9 6C9.53125 6 10 6.46875 10 7V15.0312C10 15.5625 9.53125 16 9 16C8.4375 16 8 15.5625 8 15V7C8 6.46875 8.4375 6 9 6Z"
                className={pathClasses}
            />
        </svg>
    );
};
