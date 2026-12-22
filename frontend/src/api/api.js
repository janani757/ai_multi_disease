import axios from "axios";

const api = axios.create({

    baseURL: "https://ai-multi-disease-2-mac9.onrender.com/api"S

});

api.interceptors.request.use((config) => {

    const token = localStorage.getItem("token");

    if (token) {

        config.headers.Authorization = `Bearer ${token}`;

    }

    return config;

});

export default api;