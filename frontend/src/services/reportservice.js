import api from "./api";

export const downloadCSV=()=>{

    window.open(

        api.defaults.baseURL+

        "/reports/csv"

    );

};



export const downloadExcel=()=>{

    window.open(

        api.defaults.baseURL+

        "/reports/excel"

    );

};



export const downloadPDF=()=>{

    window.open(

        api.defaults.baseURL+

        "/reports/pdf"

    );

};