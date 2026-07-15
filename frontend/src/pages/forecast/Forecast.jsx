import { useEffect, useState } from "react";

import ForecastControls from "../../components/forecast/ForecastControls";
import ForecastChart from "../../components/charts/ForecastChart";
import SummaryCard from "../../components/cards/SummaryCard";
import ModelComparisonTable from "../../components/forecast/ModelComparisonTable";
import PeakHourTable from "../../components/forecast/PeakHourTable";
import ForecastInsights from "../../components/forecast/ForecastInsights";
import ForecastHistory from "../../components/forecast/ForecastHistory";

import {
  getAvailableModels,
  generateForecast,
  getForecastAccuracy,
  getForecastComparison,
  getBestModel,
  getForecastHistory,
  getPeakHours,
} from "../../services/forecastService";


export default function Forecast() {

  const [models, setModels] = useState([]);

  const [selectedModel, setSelectedModel] = useState("prophet");

  const [period, setPeriod] = useState(24);

  const [forecast, setForecast] = useState([]);

  const [accuracy, setAccuracy] = useState({});

  const [comparison, setComparison] = useState([]);

  const [bestModel, setBestModel] = useState("");

  const [peakHours, setPeakHours] = useState([]);

  const [history, setHistory] = useState([]);


  useEffect(() => {

    loadData();

  }, []);



  async function loadData() {

    try {

      const modelData = await getAvailableModels();

      setModels(modelData.models || []);



      const acc = await getForecastAccuracy();

      setAccuracy(acc || {});



      const compare = await getForecastComparison();

      setComparison(compare.models || []);



      const best = await getBestModel();

      setBestModel(best.recommended_model || "N/A");



      const peak = await getPeakHours();

      setPeakHours(
        peak.peak_hours || peak || []
      );



      const hist = await getForecastHistory();

      setHistory(
        hist.history || hist || []
      );



      // Default forecast
      generate("prophet",24);


    }

    catch(error){

      console.error(
        "Forecast Loading Error:",
        error
      );

    }

  }



  async function generate(model, hours) {

    try {


      const result = await generateForecast({

        model:model,

        period:hours

      });



      const formatted = (result.results || []).map(item => ({

        time:item.ds,

        prediction:Number(item.yhat)

      }));



      setForecast(formatted);


    }

    catch(error){

      console.error(
        "Forecast Error:",
        error
      );


      setForecast([]);

    }

  }




  async function handleGenerate(){

    generate(
      selectedModel,
      period
    );

  }



  return (

    <div className="space-y-8">


      <h1 className="text-4xl font-bold">

        AI Traffic Forecasting

      </h1>

<s></s>


      <ForecastControls

        models={models}

        selectedModel={selectedModel}

        setSelectedModel={setSelectedModel}

        period={period}

        setPeriod={setPeriod}

        onGenerate={handleGenerate}

      />





      <div className="grid lg:grid-cols-4 gap-5">



        <SummaryCard

          title="Best Model"

          value={bestModel}

          valueClassName="text-xl"

        />




        <SummaryCard

          title="MAE"

          value={accuracy.MAE || "N/A"}

        />




        <SummaryCard

          title="RMSE"

          value={accuracy.RMSE || "N/A"}

        />




        <SummaryCard

          title="Forecast Points"

          value={forecast.length}

        />



      </div>





      <ForecastChart

        data={forecast || []}

      />





      <ModelComparisonTable

        comparison={comparison || []}

      />





      <ForecastHistory

        history={history || []}

      />





      <PeakHourTable

        data={peakHours || []}

      />





      <ForecastInsights

        forecast={forecast}

        accuracy={accuracy}

        bestModel={bestModel}

      />



    </div>

  );

}