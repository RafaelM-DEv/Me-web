import { formatValueToDisplay } from "@/utils/formatValueToDisplay";
import { DetailsWorkFront } from "@/utils/types";

export const TableSummaryEquipment = ({ data }: { data: DetailsWorkFront[] }) => {
    return (
        <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
            <table className="w-full text-left text-sm text-gray-500 rtl:text-right dark:text-gray-400">
                <thead className="bg-gray-700 text-xs uppercase text-gray-50 dark:bg-gray-700 dark:text-gray-400">
                    <tr>
                        <th scope="col" className="bg-gray-900 px-6 py-3">
                            Equipamento
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Disponibilidade de Manutenção
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Média de Horimetro
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Aproveitamento Motor
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Elevador
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Aproveitamento Elevador
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Total Horas Elevador
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Ton. Maquina
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Total Horimetro
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Taxa de Manutenção
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Aproveitamento
                        </th>
                        {/* <th scope="col" className="px-6 py-3">
                            Ações
                        </th> */}
                    </tr>
                </thead>
                <tbody>
                    {data.map((detail) => (
                        <tr
                            key={detail.equipmentName}
                            className="border-b odd:bg-white even:bg-gray-50 dark:border-gray-700 odd:dark:bg-gray-900 even:dark:bg-gray-800"
                        >
                            <th
                                scope="row"
                                className="whitespace-nowrap bg-gray-400 px-6 py-4 font-medium text-gray-50 dark:text-white"
                            >
                                {detail.equipmentName}
                            </th>
                            <td className="px-6 py-4">
                                {formatValueToDisplay({
                                    value: detail.mechanicalAvailability,
                                    precision: 2,
                                    showSignal: false,
                                    suffix: "%",
                                })}
                            </td>
                            <td className="px-6 py-4">
                                {formatValueToDisplay({
                                    value: detail.averageHourMeter,
                                    precision: 2,
                                    showSignal: false,
                                    suffix: "",
                                })}
                            </td>
                            <td className="px-6 py-4">
                                {formatValueToDisplay({
                                    value: detail.engineUtilization,
                                    precision: 2,
                                    showSignal: false,
                                    suffix: "%",
                                })}
                            </td>
                            <td className="px-6 py-4">
                                {formatValueToDisplay({
                                    value: detail.averageElevator,
                                    precision: 2,
                                    showSignal: false,
                                    suffix: "",
                                })}
                            </td>
                            <td className="px-6 py-4">
                                {formatValueToDisplay({
                                    value: detail.elevatorUtilization,
                                    precision: 2,
                                    showSignal: false,
                                    suffix: "%",
                                })}
                            </td>
                            <td className="px-6 py-4">
                                {formatValueToDisplay({
                                    value: detail.totalElevator,
                                    precision: 2,
                                    showSignal: false,
                                    suffix: "",
                                })}
                            </td>
                            <td className="px-6 py-4">
                                {formatValueToDisplay({
                                    value: detail.machineTime,
                                    precision: 2,
                                    showSignal: false,
                                    suffix: "",
                                })}
                            </td>
                            <td className="px-6 py-4">
                                {formatValueToDisplay({
                                    value: detail.totalHourmeter,
                                    precision: 2,
                                    showSignal: false,
                                    suffix: "",
                                })}
                            </td>
                            <td className="px-6 py-4">
                                {formatValueToDisplay({
                                    value: detail.maintenance,
                                    precision: 2,
                                    showSignal: false,
                                    suffix: "%",
                                })}
                            </td>
                            <td className="px-6 py-4">
                                {formatValueToDisplay({
                                    value: detail.utilization,
                                    precision: 2,
                                    showSignal: false,
                                    suffix: "",
                                })}
                            </td>

                            {/* <td className="px-6 py-4">
                                <a href="#" className="font-medium text-blue-600 hover:underline dark:text-blue-500">
                                    Visualizar
                                </a>
                            </td> */}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
