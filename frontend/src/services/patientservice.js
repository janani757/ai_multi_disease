import api from "./api";

// ===========================
// GET ALL PATIENTS
// ===========================

export const getPatients = () => {
    return api.get("/patients/");
};

// ===========================
// ADD PATIENT
// ===========================

export const addPatient = (patient) => {
    return api.post("/patients/", patient);
};

// ===========================
// UPDATE PATIENT
// ===========================

export const updatePatient = (id, patient) => {
    return api.put(`/patients/${id}`, patient);
};

// ===========================
// DELETE PATIENT
// ===========================

export const deletePatient = (id) => {
    return api.delete(`/patients/${id}`);
};