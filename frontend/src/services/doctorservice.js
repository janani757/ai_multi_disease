import api from "./api";

// ===========================
// GET ALL DOCTORS
// ===========================

export const getDoctors = () => {
    return api.get("/doctors/");
};

// ===========================
// ADD DOCTOR
// ===========================

export const addDoctor = (doctor) => {
    return api.post("/doctors/", doctor);
};

// ===========================
// UPDATE DOCTOR
// ===========================

export const updateDoctor = (id, doctor) => {
    return api.put(`/doctors/${id}`, doctor);
};

// ===========================
// DELETE DOCTOR
// ===========================

export const deleteDoctor = (id) => {
    return api.delete(`/doctors/${id}`);
};