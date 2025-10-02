"use client";
import { Harvester, Tractor, Truck } from "@/assets/icons";
import { TableSummaryEquipment } from "@/components/automation-report/table-summary-equipment";
import { TabButton } from "@/components/operational/onlineEquipments/tab-button";
import { Progressbar } from "@/components/ui/progressbar";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetData } from "@/utils/hooks/useGetData";
import { DetailsWorkFrontResponse } from "@/utils/types";

const TypeEquipment = {
    tractor: "Trator",
    truck: "Caminhão",
    harvester: "Colhedora",
};

export default function SummaryAutomationReport({
    params,
}: {
    params: { id: string; typeEquipment: "tractor" | "truck" | "harvester" };
}) {
    const { data: details, isLoading } = useGetData<DetailsWorkFrontResponse>({
        url: "/automation-report/details/" + params.typeEquipment + "/" + params.id,
        refetchInterval: 60 * 1000,
    });

    const tabs = {
        harvester: {
            icon: Harvester,
        },

        tractor: {
            icon: Tractor,
        },
        truck: {
            icon: Truck,
        },
    };

    const values = {
        goalHour: 24,
        totalHour: 12,
        goalTonne: 135.36,
        totalTonne: 129.99,
    };

    const calcPercentage = (parcial: number, total: number) => {
        const percentage = (parcial / total) * 100;

        return percentage;
    };

    return (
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
            <div className="flex h-auto w-full flex-row items-start justify-around gap-px rounded-lg bg-gradient-to-r from-slate-500 via-slate-600 to-slate-700 p-12">
                <div className="flex w-1/4 flex-col">
                    <p className="text-2xl font-bold uppercase text-white">
                        Informações <br /> do grupo
                    </p>
                    <div className="my-4 border-t"></div>
                    <p className="pb-3 pt-3 font-semibold text-white">Total de equipamentos</p>
                    <div>
                        <div className="flex w-full flex-col items-center justify-between gap-6 md:flex-row md:gap-0">
                            {!isLoading ? (
                                <TabButton
                                    type={params.typeEquipment}
                                    value={39}
                                    icon={tabs[params.typeEquipment].icon}
                                />
                            ) : (
                                <Skeleton className="h-9 w-[93px] rounded-full" />
                            )}
                        </div>
                    </div>
                    <p className="pb-3 pt-3 font-semibold text-white">Frente de trabalho</p>
                    <p className="pb-3 text-white">
                        {params.id} {TypeEquipment[params.typeEquipment]}
                    </p>
                </div>
                <div className="flex w-1/2 flex-col">
                    <div className="flex w-full justify-between">
                        <div className="flex w-1/3 flex-col">
                            <h2 className="text-2xl font-bold uppercase text-white">Tempo Real</h2>
                            <div className="my-4 border-t"></div>

                            <p className="font-semibold text-white">Horas correntes dia</p>
                            <div className="m-2 ml-0 flex h-10 w-10 items-center justify-center rounded-full bg-blue-400 p-2 text-white">
                                {values.totalHour}
                            </div>
                            <p className="font-semibold text-white">Tonelada Hora</p>
                            <p className="text-white">{values.totalTonne}</p>
                        </div>
                        <div className="flex w-1/3 flex-col">
                            <h2 className="text-2xl font-bold uppercase text-white">Projeção</h2>
                            <div className="my-4 border-t"></div>
                            <p className="font-semibold text-white">Horas totais</p>
                            <div className="m-2 ml-0 flex h-10 w-10 items-center justify-center rounded-full bg-green-400 p-2 text-white">
                                {values.goalHour}
                            </div>
                            <p className="font-semibold text-white">Tonelada Hora</p>
                            <p className="text-white">{values.goalTonne}</p>
                        </div>
                    </div>
                    <div className="mt-6 flex flex-col">
                        <p className="font-semibold text-yellow-500">
                            TOTAL TONELADA HORA (TON/H) X PROJEÇÃO TONELADA HORA (TON/h)
                        </p>
                        <div className="flex flex-row items-center">
                            <p className="mr-2 font-bold text-white">
                                {calcPercentage(values.totalTonne, values.goalTonne).toFixed(2)}%
                            </p>
                            <Progressbar
                                progress={calcPercentage(values.totalTonne, values.goalTonne)}
                                color="#00B16B"
                                resetAnimation={false}
                            />
                        </div>
                    </div>
                </div>
            </div>
            <TableSummaryEquipment data={details?.equipments ?? []} />
        </div>
    );
}
