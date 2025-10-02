interface FormatValueToDisplayParams {
    value: number;
    suffix?: string;
    showSignal?: boolean;
    precision?: number;
}

/**
 * Function that will format the data value to display.
 * @param value - The value to be formatted.
 * @param suffix - The suffix to be added to the value.
 * @param showSignal - If the signal should be shown.
 * @param precision - The precision of the value.
 */
export const formatValueToDisplay = ({
    value = 0,
    suffix = "h",
    showSignal = false,
    precision = 2,
}: FormatValueToDisplayParams) => {
    const formattedValue = parseFloat(value?.toFixed(precision));

    const signal = value > 0 && showSignal ? "+" : "";

    return `${signal}${formattedValue.toString()}${suffix}`;
};
