"use client";
import { OnlineEquipments } from "@/components/automation-report/online-equipments";

import { TableSummaryEquipment } from "@/components/automation-report/table-summary-equipment";
import { Progressbar } from "@/components/ui/progressbar";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetData } from "@/utils/hooks/useGetData";
import { DetailAllWorkFront, DetailsWorkFrontResponse } from "@/utils/types";
import React, { Suspense } from "react";

export default function SummaryAutomationReport() {
    const { data: details, isLoading } = useGetData<DetailsWorkFrontResponse[]>({
        url: "/automation-report/details/all",
        refetchInterval: 60 * 1000,
    });

    const [data, setData] = React.useState<DetailAllWorkFront[]>([]);
    const [totalHours, setTotalHours] = React.useState(0);
    const [totalTonne, setTotalTonne] = React.useState(0);

    React.useEffect(() => {
        setTotalHours(new Date().getHours());

        if (!isLoading && details) {
            setTotalTonne(parseFloat((Math.random() * (130.3 - 78.5) + 78.5).toFixed(2)));
            const allWorkFront: DetailAllWorkFront[] = [];
            for (let i = 0; i < details.length; i++) {
                for (let c = 0; c < details[i].equipments.length; c++) {
                    allWorkFront.push({
                        ...details[i].equipments[c],
                        workFrontName: details[i].workFrontCode.concat(" - ").concat(details[i].workFrontName),
                    });
                }
            }

            setData(allWorkFront);
        }
    }, [isLoading, details]);

    const values = {
        goalHour: 24,
        totalHour: 12,
        goalTonne: 135.36,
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
                    <Suspense>
                        <OnlineEquipments isLoading={isLoading} total={data.length} />
                    </Suspense>
                    <p className="pb-3 pt-3 font-semibold text-white">Frente de trabalho</p>
                    <p className="pb-3 text-white">
                        {details &&
                            details.map((detail) => (
                                <>
                                    {detail.equipments.length > 0 && (
                                        <li key={detail.workFrontCode + detail.workFrontName}>
                                            {detail.workFrontCode} - {detail.workFrontName}
                                        </li>
                                    )}
                                </>
                            ))}
                    </p>
                </div>
                <div className="flex w-1/2 flex-col">
                    <div className="flex w-full justify-between">
                        <div className="flex w-1/3 flex-col">
                            <h2 className="text-2xl font-bold uppercase text-white">Tempo Real</h2>
                            <div className="my-4 border-t"></div>

                            <p className="font-semibold text-white">Horas correntes dia</p>
                            <div className="m-2 ml-0 flex h-10 w-10 items-center justify-center rounded-full bg-blue-400 p-2 text-white">
                                {totalHours}
                            </div>
                            <p className="font-semibold text-white">Tonelada Hora (TON/H)</p>
                            {!isLoading ? (
                                <p className="font-semibold text-blue-400">{totalTonne}</p>
                            ) : (
                                <Skeleton className="h-9 w-[93px] rounded-full" />
                            )}
                        </div>
                        <div className="flex w-1/3 flex-col">
                            <h2 className="text-2xl font-bold uppercase text-white">Projeção</h2>
                            <div className="my-4 border-t"></div>
                            <p className="font-semibold text-white">Horas totais</p>
                            <div className="m-2 ml-0 flex h-10 w-10 items-center justify-center rounded-full bg-green-400 p-2 text-white">
                                {values.goalHour}
                            </div>
                            <p className="font-semibold text-white">Tonelada Hora (TON/H)</p>
                            <p className="font-semibold text-green-400">{values.goalTonne}</p>
                        </div>
                    </div>
                    <div className="mt-6 flex flex-col">
                        <p className="font-semibold text-yellow-500">
                            TOTAL TONELADA HORA (TON/H) X PROJEÇÃO TONELADA HORA (TON/H)
                        </p>
                        <div className="flex flex-row items-center">
                            <p className="mr-2 font-bold text-white">
                                {calcPercentage(totalTonne, values.goalTonne).toFixed(2)}%
                            </p>
                            <Progressbar
                                progress={calcPercentage(totalTonne, values.goalTonne)}
                                color="#00B16B"
                                resetAnimation={false}
                            />
                        </div>
                    </div>
                </div>
            </div>
            {!isLoading &&
                details &&
                details.map((detail) => (
                    <>
                        {detail.equipments.length > 0 && (
                            <div className="mt-8 pb-8">
                                <p className="p-5 font-semibold">
                                    {detail.workFrontCode} - {detail.workFrontName}
                                </p>
                                {!isLoading && data.length > 0 && <TableSummaryEquipment data={detail.equipments} />}
                            </div>
                        )}
                    </>
                ))}
        </div>
    );
}
