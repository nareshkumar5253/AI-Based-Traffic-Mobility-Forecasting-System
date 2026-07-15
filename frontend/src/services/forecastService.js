import api from "./api";



export const getAvailableModels = async () => {

    const res = await api.get(
        "/forecast/available-models"
    );

    return res.data;

};



export const getForecastAccuracy = async () => {

    const res = await api.get(
        "/forecast/accuracy"
    );

    return res.data;

};



export const getForecastComparison = async () => {

    const res = await api.get(
        "/forecast/compare"
    );

    return res.data;

};



export const getBestModel = async () => {

    const res = await api.get(
        "/forecast/best-model"
    );

    return res.data;

};



export const generateForecast = async(payload)=>{


    const res = await api.post(

        "/forecast/generate",

        payload

    );


    return res.data;


};



export const getForecastHistory = async()=>{


    const res = await api.get(

        "/forecast/history"

    );


    return res.data;


};



export const getPeakHours = async()=>{


    const res = await api.get(

        "/forecast/peak-hours"

    );


    return res.data;


};