export interface IconProps {
    pathClassName?: string;
    svgClassName?: string;
}

export type EquipmentType = "harvester" | "tractor" | "truck";

export interface Trend {
    date: string;
    value: number;
}

export interface Data {
    total: number;
    control: number;
    goal?: number;
}

export interface RequestParams {
    date: string | null;
    equipment_type: EquipmentType | null;
    unit_id: string | null;
}

export interface DetailsWorkFront {
    equipmentName: string;
    mechanicalAvailability: number;
    averageHourMeter: number;
    engineUtilization: number;
    averageElevator: number;
    elevatorUtilization: number;
    totalElevator: number;
    machineTime: number;
    totalHourmeter: number;
    maintenance: number;
    utilization: number;
}

export interface DetailAllWorkFront extends DetailsWorkFront {
    workFrontName: string;
}

export interface DetailsWorkFrontResponse {
    equipments: DetailsWorkFront[];
    workFrontName: string;
    workFrontCode: string;
    totalHours: number;
}
