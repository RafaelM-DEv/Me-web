import { ExternalLink } from "lucide-react";

interface NavigateButton {
    link: string;
}

export const NavigateButton = ({ link }: NavigateButton) => {
    return (
        <a href={link} target="_parent" rel="noreferrer">
            <button
                className="
                    z-20
                    flex
                    items-center
                    justify-center
                    rounded-lg
                    p-3
                    transition-all
                    duration-300
                    ease-in-out
                    hover:bg-custom-blue-500/10
                "
            >
                <ExternalLink className="flex h-4 w-4 text-custom-blue-500" />
            </button>
        </a>
    );
};
