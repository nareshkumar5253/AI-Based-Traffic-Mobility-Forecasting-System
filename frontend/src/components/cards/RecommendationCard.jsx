export default function RecommendationCard({ recommendations }) {

  return (

    <div className="bg-white rounded-xl shadow-lg p-6">

      <h2 className="text-xl font-semibold mb-5">

        AI Recommendations

      </h2>

      {recommendations.map((item,index)=>(

        <div
          key={index}
          className="border-b py-3"
        >

          {item.recommendation}

        </div>

      ))}

    </div>

  );

}