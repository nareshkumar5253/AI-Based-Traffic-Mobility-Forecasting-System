import axios from "axios";


const api = axios.create({

    baseURL: "http://localhost:8000",

    headers: {
        "Content-Type": "application/json",
    },

});



// JWT Token Interceptor
api.interceptors.request.use(

    (config) => {


        const token = localStorage.getItem("token");


        console.log(
            "JWT TOKEN:",
            token
        );


        if (token) {

            config.headers.Authorization =
                `Bearer ${token}`;

        }


        console.log(
            "REQUEST:",
            config.url
        );


        console.log(
            "AUTH HEADER:",
            config.headers.Authorization
        );


        return config;


    },


    (error) => {

        return Promise.reject(error);

    }

);



// Handle Unauthorized Response
api.interceptors.response.use(

    (response)=>{

        return response;

    },


    (error)=>{


        if(error.response?.status === 401){


            console.log(
                "Unauthorized - Token Invalid"
            );


            // Optional logout
            // localStorage.removeItem("token");


        }


        return Promise.reject(error);


    }

);



export default api;