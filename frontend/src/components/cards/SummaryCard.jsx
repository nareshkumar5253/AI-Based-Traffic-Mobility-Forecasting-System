export default function SummaryCard({
  title,
  value,
  valueClassName = "text-3xl",
}) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">

      <p className="text-gray-500 text-sm">

        {title}

      </p>

      <h2 className={`${valueClassName} font-bold mt-3`}>

        {value ?? "-"}

      </h2>

    </div>
  );
}