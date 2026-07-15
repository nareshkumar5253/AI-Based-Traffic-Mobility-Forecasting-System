import API from "../api/axios";


export const getDashboardOverview = async () => {
  const response = await API.get("/dashboard/overview");
  return response.data;
};


export const getForecast24Hours = async () => {
  const response = await API.get("/forecast/24hours");
  return response.data;
};


export const getAlerts = async () => {
  const response = await API.get("/alerts");

  return response.data.alerts || response.data || [];
};


export const generateAlerts = async () => {
  const response = await API.post("/alerts/generate");

  return response.data.alerts || response.data || [];
};


export const getHighAlerts = async () => {
  const response = await API.get("/alerts/high");

  return response.data.alerts || response.data || [];
};


export const getCongestion = async () => {
  const response = await API.get("/congestion");

  return response.data;
};


export const getRecommendations = async () => {
  const response = await API.get("/recommendations");

  return response.data.recommendations || response.data || [];
};


export const generateRecommendations = async () => {
  const response = await API.post("/recommendations/generate");

  return response.data.recommendations || response.data || [];
};


export const getRoutesSummary = async () => {
  const response = await API.get("/dashboard/routes");

  return response.data;
};


export const getTopCongested = async () => {
  const response = await API.get("/dashboard/top-congested");

  return response.data;
};


export const getVehicleTrend = async () => {
  const response = await API.get("/dashboard/vehicle-trend");

  return response.data;
};


export const getAnomalies = async () => {
  const response = await API.get("/anomaly");

  return response.data.anomalies || response.data || [];
};