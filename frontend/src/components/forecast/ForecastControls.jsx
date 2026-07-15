export default function ForecastControls({
  models,
  selectedModel,
  setSelectedModel,
  period,
  setPeriod,
  onGenerate,
}) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">

      <h2 className="text-2xl font-semibold mb-6">
        Forecast Configuration
      </h2>

      <div className="grid md:grid-cols-3 gap-6">

        {/* Forecast Model */}
        <div>
          <label className="block mb-2 font-medium">
            Forecast Model
          </label>

          <select
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value)}
            className="w-full border rounded-lg p-3"
        >
            {models.map((model) => (
                <option
                    key={model.id}
                    value={model.id}
                >
                    {model.name}
                </option>
            ))}
        </select>
        </div>

        {/* Forecast Period */}
        <div>
          <label className="block mb-2 font-medium">
            Forecast Period
          </label>

          <select
            value={period}
            onChange={(e) =>
              setPeriod(Number(e.target.value))
            }
            className="w-full border rounded-lg p-3"
          >
            <option value={24}>Next 24 Hours</option>
            <option value={168}>Next 7 Days</option>
          </select>
        </div>

        {/* Generate Button */}
        <div className="flex items-end">

          <button
            onClick={onGenerate}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg p-3 font-semibold transition"
          >
            Generate Forecast
          </button>

        </div>

      </div>

    </div>
  );
}