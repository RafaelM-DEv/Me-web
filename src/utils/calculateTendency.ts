import { Trend } from "./types";

/**
 * Calculates the tendency of the last two values in a given array of data.
 * @param data - The data to calculate the tendency of.
 */
export const calculateTendency = (data: Trend[]) => {
    const lastIndex = data?.length - 1;

    const lastValue = data[lastIndex]?.value;
    const penultValue = data[lastIndex - 1]?.value;

    if (lastValue > penultValue) {
        return 1; // increasing
    } else {
        return -1; // decreasing
    }
};
