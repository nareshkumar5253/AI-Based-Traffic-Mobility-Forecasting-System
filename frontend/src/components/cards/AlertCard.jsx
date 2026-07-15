export default function AlertCard({ alerts }) {

  return (

    <div className="bg-white rounded-xl shadow-lg p-6">

      <h2 className="text-xl font-semibold mb-5">

        Recent Alerts

      </h2>

      {alerts.map((item,index)=>(

        <div
          key={index}
          className="border-b py-3"
        >

          <p className="font-semibold">

            {item.message}

          </p>

          <span className="text-gray-500">

            {item.level}

          </span>

        </div>

      ))}

    </div>

  );

}