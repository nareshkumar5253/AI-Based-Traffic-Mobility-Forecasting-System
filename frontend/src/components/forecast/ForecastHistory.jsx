export default function ForecastHistory({ history = [] }) {

    const formatDate = (value) => {
        try {
            return new Date(value).toLocaleString();
        } catch (_e) {
            return value;
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-lg p-6">

            <h2 className="text-2xl font-bold mb-5">Forecast History</h2>

            {history.length === 0 ? (
                <p className="text-gray-500">No forecast history available.</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full table-auto">
                        <thead>
                            <tr className="bg-gray-50">
                                <th className="p-3 text-left">ID</th>
                                <th className="p-3 text-left">Model</th>
                                <th className="p-3 text-left">Route</th>
                                <th className="p-3 text-left">Period</th>
                                <th className="p-3 text-left">MAE</th>
                                <th className="p-3 text-left">RMSE</th>
                                <th className="p-3 text-left">Total</th>
                                <th className="p-3 text-left">Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {history.map((item) => (
                                <tr key={item.id} className="border-b hover:bg-gray-50">
                                    <td className="p-3">{item.id}</td>
                                    <td className="p-3">{item.model}</td>
                                    <td className="p-3">{item.route_id ?? "ALL"}</td>
                                    <td className="p-3">{item.forecast_period}</td>
                                    <td className="p-3">{item.mae}</td>
                                    <td className="p-3">{item.rmse}</td>
                                    <td className="p-3">{item.total_predictions ?? "-"}</td>
                                    <td className="p-3">{formatDate(item.created_at)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

        </div>
    );

}