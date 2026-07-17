import api from "./api";



export const getAppointments = ()=>{

    return api.get(
        "/appointments"
    );

};



export const addAppointment=(data)=>{

    return api.post(
        "/appointments",
        data
    );

};



export const updateAppointment=(id,data)=>{

    return api.put(
        `/appointments/${id}`,
        data
    );

};



export const deleteAppointment=(id)=>{

    return api.delete(
        `/appointments/${id}`
    );

};