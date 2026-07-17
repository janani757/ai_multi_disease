import api from "./api";

// Appointment APIs

export const getAppointments = () => {

    return api.get("/appointments/");

};

export const addAppointment = (data) => {

    return api.post("/appointments/", data);

};

export const updateAppointment = (id, data) => {

    return api.put(`/appointments/${id}`, data);

};

export const deleteAppointment = (id) => {

    return api.delete(`/appointments/${id}`);

};

// Patient APIs

export const getPatients = () => {

    return api.get("/patients/");

};

// Doctor APIs

export const getDoctors = () => {

    return api.get("/doctors/");

};