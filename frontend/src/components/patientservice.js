import api from "./api";

export const getPatients=()=>{

    return api.get("/patient");

}

export const addPatient=(data)=>{

    return api.post("/patient",data);

}

export const updatePatient=(id,data)=>{

    return api.put(`/patient/${id}`,data);

}

export const deletePatient=(id)=>{

    return api.delete(`/patient/${id}`);

}