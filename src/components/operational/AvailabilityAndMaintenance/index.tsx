import { Content } from "./content";

// TODO - Wait for the API to separate the availability from the maintenance endpoint.
/**
 * Component that shows the availability data and the maintenance data.
 * We had to put these two components together because they share the same API endpoint.
 */
export const AvailabilityAndMaintenance = () => {
    return (
        <div className="flex h-full w-full flex-col items-start justify-between gap-4">
            <Content />
        </div>
    );
};
