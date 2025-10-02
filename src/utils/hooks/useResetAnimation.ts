import { useEffect, useState } from "react";

/**
 * Hook to reset animation when refetching data.
 * @param isRefetching - Boolean to indicate if data is being refetched.
 */
export const useResetAnimation = (isRefetching: boolean) => {
    const [resetAnimation, setResetAnimation] = useState(false);

    useEffect(() => {
        if (!isRefetching) setResetAnimation(true);
        setTimeout(() => setResetAnimation(false), 1);
    }, [isRefetching]);

    return resetAnimation;
};
