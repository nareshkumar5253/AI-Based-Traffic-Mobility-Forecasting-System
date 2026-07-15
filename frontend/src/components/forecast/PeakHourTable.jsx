export default function PeakHourTable({ data = [] }) {

  const formatHour = (value) => {
    try {
      return new Date(value).toLocaleString();
    } catch (_e) {
      return value;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-5">Peak Hours</h2>

      {data.length === 0 ? (
        <p className="text-gray-500">No peak hour data available.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full table-auto">
            <thead>
              <tr className="bg-gray-50">
                <th className="p-3 text-left">Hour</th>
                <th className="p-3 text-left">Expected Vehicles</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, idx) => (
                <tr key={idx} className="border-b hover:bg-gray-50">
                  <td className="p-3">{formatHour(item.hour)}</td>
                  <td className="p-3">{item.expected_vehicle_count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );

}