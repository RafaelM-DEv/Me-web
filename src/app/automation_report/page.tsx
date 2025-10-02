"use client";
import TractorIcon from "@/assets/tractor.svg";
import TruckIcon from "@/assets/truck.svg";
import HarvesterIcon from "@/assets/harvester.svg";
import { Progress } from "@/components/operational/AvailabilityAndMaintenance/progress";
import { Container } from "@/components/ui/container";
import { useGetData } from "@/utils/hooks/useGetData";
import { Skeleton } from "@/components/ui/skeleton";
import { ProgressAutomation } from "@/components/automation-report/progress";
import { NavigateButton } from "@/components/operational/navigate-button";

export interface WorkFrontSummary {
    name: string;
    code: number;
    harvester: {
        totalHourmeter: number;
        totalElevator: number;
        mechanicalAvailability: number;
        engineUtilization: number;
        elevatorUtilization: number;
    };
    tractor: {
        totalHourmeter: number;
        totalAutomaticPilot: number;
        mechanicalAvailability: number;
        engineUtilization: number;
        operacionalEfficiency: number;
    };
    truck: {
        totalOdometer: number;
        mechanicalAvailability: number;

        engineUtilization: number;
        elevatorUtilization: number;
    };
}

export default function AutomationReport() {
    const { data: workFronts, isLoading } = useGetData<WorkFrontSummary[]>({
        url: "/automation-report",
        refetchInterval: 60 * 1000,
    });

    // console.log(workFronts);
    // const { data: workFronts }: GenericResponse = await getEfficiencyData();

    return (
        <main
            data-testid="home"
            className="
                flex
                h-full
                min-h-screen
                w-full
                flex-col
                items-start
                justify-between
                gap-4
                self-end
                xl:flex-row
            "
        >
            <div
                className="
                flex-column
                h-screen
                w-full
                max-w-full
                items-start
                justify-start
                gap-4
                self-end
                p-4
            "
            >
                {isLoading && <Skeleton />}

                {!isLoading && workFronts?.length === 0 && (
                    <div className="bg-custom mb-6 flex w-full flex-col items-start gap-4 rounded-2xl p-6">
                        <p className="font-bold">Não há dados disponíveis</p>
                    </div>
                )}

                {!isLoading &&
                    workFronts?.map((workFront) => (
                        <div
                            key={workFront.name}
                            className="bg-custom mb-6 flex w-full flex-col items-start gap-4 rounded-2xl p-6"
                        >
                            <p className="font-bold">{workFront.name}</p>

                            <div className="flex h-full w-full">
                                <div className="w-1/3 p-3">
                                    <Container
                                        testId={workFront.name + "harvester"}
                                        title="Colhedoras   "
                                        description="Porcentagens das disponibilidades"
                                        icon={HarvesterIcon}
                                        haveDivider
                                        className="h-[650px]"
                                        additionalContent={
                                            <NavigateButton
                                                link={`/automation_report/${workFront.code}/harvester/summary`}
                                            />
                                        }
                                    >
                                        <div className="flex h-full w-full flex-1 flex-col items-center justify-between gap-6 md:flex-row md:flex-wrap lg:flex-nowrap lg:gap-4">
                                            <ProgressAutomation
                                                title="Total horímetro"
                                                isLoading={isLoading}
                                                value={workFront.harvester.totalHourmeter}
                                            />
                                            <ProgressAutomation
                                                title="Total elevador"
                                                isLoading={isLoading}
                                                value={workFront.harvester.totalElevator}
                                            />
                                        </div>
                                        <div className="flex w-full flex-col items-start justify-start gap-4">
                                            <Progress
                                                isLoading={isLoading}
                                                resetAnimation={false}
                                                color="#00B16B"
                                                control={"0"}
                                                progress={workFront.harvester.mechanicalAvailability}
                                                title="Disp. Mecânica"
                                            />
                                            <Progress
                                                isLoading={isLoading}
                                                resetAnimation={false}
                                                color="#24C0DE"
                                                control={"0"}
                                                progress={workFront.harvester.engineUtilization}
                                                title="Aprov. Motor"
                                            />
                                            <Progress
                                                isLoading={isLoading}
                                                resetAnimation={false}
                                                color="#8F8CB5"
                                                control={"0"}
                                                progress={workFront.harvester.elevatorUtilization}
                                                title="Apro. Elevador"
                                            />
                                        </div>
                                        {/* <div className="flex w-full items-center justify-center">
                                    <Link href={`/automation_report/${workFront.code}/harvester/summary`}>
                                        <div className="cursor-pointer rounded-md px-4 py-2 text-center font-medium shadow-sm ring-1 ring-slate-700/10 hover:bg-slate-50">
                                            Ver Detalhes
                                        </div>
                                    </Link>
                                </div> */}
                                    </Container>
                                </div>
                                <div className="w-1/3 p-3">
                                    <Container
                                        title="Tratores"
                                        testId={workFront.name + "tractor"}
                                        description="Porcentagens das disponibilidades"
                                        icon={TractorIcon}
                                        haveDivider
                                    >
                                        <div className="flex h-full w-full flex-1 flex-col items-center justify-between gap-6 md:flex-row md:flex-wrap lg:flex-nowrap lg:gap-4">
                                            <ProgressAutomation
                                                title="Total horímetro"
                                                isLoading={isLoading}
                                                value={workFront.tractor.totalHourmeter}
                                            />
                                            <ProgressAutomation
                                                title="Total piloto automático"
                                                isLoading={isLoading}
                                                value={workFront.tractor.totalAutomaticPilot}
                                            />
                                        </div>
                                        <div className="flex w-full flex-col items-start justify-start gap-4">
                                            <Progress
                                                isLoading={isLoading}
                                                resetAnimation={false}
                                                color="#00B16B"
                                                control={"0"}
                                                progress={workFront.tractor.mechanicalAvailability}
                                                title="Disp. Mecânica"
                                            />
                                            <Progress
                                                isLoading={isLoading}
                                                resetAnimation={false}
                                                color="#24C0DE"
                                                control={"0"}
                                                progress={workFront.tractor.operacionalEfficiency}
                                                title="Eficiência Operacional"
                                            />
                                            <Progress
                                                isLoading={isLoading}
                                                resetAnimation={false}
                                                color="#8F8CB5"
                                                control={"0"}
                                                progress={workFront.tractor.engineUtilization}
                                                title="Taxa utilização da máquina"
                                            />
                                        </div>
                                        {/* <div className="flex w-full items-center justify-center">
                                    <Link href={`/automation_report/${workFront.code}/tractor/summary`}>
                                        <div className="cursor-pointer rounded-md px-4 py-2 text-center font-medium shadow-sm ring-1 ring-slate-700/10 hover:bg-slate-50">
                                            Ver Detalhes
                                        </div>
                                    </Link>
                                </div> */}
                                    </Container>
                                </div>
                                <div className="w-1/3 p-3">
                                    <Container
                                        title="Caminhões"
                                        testId={workFront.name + "truck"}
                                        description="Porcentagens das disponibilidades"
                                        icon={TruckIcon}
                                        haveDivider
                                    >
                                        <div className="flex h-full w-full flex-1 flex-col items-center justify-between gap-6 md:flex-row md:flex-wrap lg:flex-nowrap lg:gap-4">
                                            <ProgressAutomation
                                                title="Total odomêtro"
                                                isLoading={isLoading}
                                                value={workFront.truck.totalOdometer}
                                            />
                                        </div>
                                        <div className="flex w-full flex-col items-start justify-start gap-4">
                                            <Progress
                                                isLoading={isLoading}
                                                resetAnimation={false}
                                                color="#00B16B"
                                                control={"0"}
                                                progress={workFront.truck.mechanicalAvailability}
                                                title="Disp. Mecânica"
                                            />
                                            <Progress
                                                isLoading={isLoading}
                                                resetAnimation={false}
                                                color="#24C0DE"
                                                control={"0"}
                                                progress={workFront.truck.elevatorUtilization}
                                                title="Eficiência Operacional"
                                            />
                                            <Progress
                                                isLoading={isLoading}
                                                resetAnimation={false}
                                                color="#8F8CB5"
                                                control={"0"}
                                                progress={workFront.truck.engineUtilization}
                                                title="Taxa utilização da máquina"
                                            />
                                        </div>
                                        {/* <div className="flex w-full items-center justify-center">
                                    <Link href={`/automation_report/${workFront.code}/truck/summary`}>
                                        <div className="cursor-pointer rounded-md px-4 py-2 text-center font-medium shadow-sm ring-1 ring-slate-700/10 hover:bg-slate-50">
                                            Ver Detalhes
                                        </div>
                                    </Link>
                                </div> */}
                                    </Container>
                                </div>
                            </div>
                        </div>
                    ))}
            </div>
        </main>
    );
}
