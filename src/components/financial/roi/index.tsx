import Image from "next/image";

import { Return } from "./return";
import { Investment } from "./investment";

import Money from "@/assets/money-banner.svg";

/**
 * Section that contains the ROI data.
 */
export const Roi = () => {
    return (
        <section className="relative flex h-auto w-full flex-col gap-6 overflow-hidden rounded-2xl bg-custom-blue-700 p-6">
            {/* Background Image */}
            <div className="absolute left-0 top-0 z-10 h-full w-full bg-gradient-to-r from-[#050412] to-[#05041200]">
                <Image
                    src={Money}
                    alt="Money"
                    priority
                    width={400}
                    height={400}
                    className="absolute bottom-0 right-10 opacity-30 md:-bottom-16 md:right-20"
                />
            </div>

            <Investment />

            <div className="z-20 h-px w-full flex-none bg-custom-gray-700" />

            <Return />
        </section>
    );
};
