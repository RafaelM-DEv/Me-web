/**
 * Get the color of the control based on the value.
 * @param value - The value of the control.
 * @param defaultColor - The default color of the control.
 */
export const getControlColor = (value: string, defaultColor: string, invertColors?: boolean) => {
    if (invertColors) {
        return value.includes("-") ? "text-custom-green" : "text-custom-red";
    } else {
        return value.includes("-") ? "text-custom-red" : "text-custom-green";
    }

    return defaultColor;
};
