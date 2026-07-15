export default function ModelComparisonTable({ comparison }) {

    return (

        <div className="bg-white rounded-xl shadow-lg p-6">

            <h2 className="text-2xl font-bold mb-5">

                Model Comparison

            </h2>

            <table className="w-full">

                <thead>

                    <tr className="border-b">

                        <th className="p-3 text-left">Model</th>

                        <th className="p-3">MAE</th>

                        <th className="p-3">RMSE</th>

                        <th className="p-3">MAPE</th>

                        <th className="p-3">R²</th>

                    </tr>

                </thead>

                <tbody>

                    {comparison.map((item) => (

                        <tr
                            key={item.model}
                            className="border-b hover:bg-gray-100"
                        >

                            <td className="p-3">

                                {item.model}

                            </td>

                            <td className="text-center">

                                {item.MAE}

                            </td>

                            <td className="text-center">

                                {item.RMSE}

                            </td>

                            <td className="text-center">

                                {item.MAPE}%

                            </td>

                            <td className="text-center">

                                {item.R2}

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}