"use client";

import * as React from "react";
import * as SwitchPrimitives from "@radix-ui/react-switch";

import { cn } from "@/utils/cn";

const Switch = React.forwardRef<
    React.ElementRef<typeof SwitchPrimitives.Root>,
    React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root> & { thumbClassName?: string }
>(({ className, thumbClassName, ...props }, ref) => (
    <SwitchPrimitives.Root
        className={cn(
            "data-[state=unchecked]:border-1 peer flex h-[14px] w-6 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors data-[state=unchecked]:border-custom-gray-400 data-[state=checked]:bg-custom-blue-500 data-[state=unchecked]:bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:cursor-not-allowed disabled:opacity-50 dark:data-[state=checked]:bg-neutral-50 dark:data-[state=unchecked]:bg-neutral-800 dark:focus-visible:ring-neutral-300 dark:focus-visible:ring-offset-neutral-950",
            className,
        )}
        {...props}
        ref={ref}
    >
        <SwitchPrimitives.Thumb
            className={cn(
                "pointer-events-none h-2 w-2 rounded-full bg-white shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-[10.5px] data-[state=unchecked]:translate-x-0.5 data-[state=unchecked]:bg-custom-gray-400",
                thumbClassName,
            )}
        />
    </SwitchPrimitives.Root>
));
Switch.displayName = SwitchPrimitives.Root.displayName;

export { Switch };
