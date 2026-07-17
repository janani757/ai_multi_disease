import api from "./api";

export const getCounts = () => {

    return api.get("/analytics/");

};