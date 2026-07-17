import React, { useEffect, useState } from "react";

import PatientForm from "../components/PatientForm";
import PatientTable from "../components/PatientTable";
import PatientPagination from "../components/PatientPagination";

import {
  getPatients,
  addPatient,
  updatePatient,
  deletePatient
} from "../services/patientservice";

function Patients() {

  const [patients, setPatients] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [edit, setEdit] = useState(null);
  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  const recordsPerPage = 5;

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    const res = await getPatients();

    setPatients(res.data);
    setFiltered(res.data);
  };

  const savePatient = async (data) => {

    if (edit) {
      await updatePatient(edit.id, data);
      setEdit(null);
    } else {
      await addPatient(data);
    }

    loadPatients();
  };

  const removePatient = async (id) => {
    await deletePatient(id);
    loadPatients();
  };

  const searchPatient = (value) => {

    setSearch(value);

    const result = patients.filter((p) =>
      p.name.toLowerCase().includes(value.toLowerCase())
    );

    setFiltered(result);
    setCurrentPage(1);
  };

  const lastIndex = currentPage * recordsPerPage;
  const firstIndex = lastIndex - recordsPerPage;

  const currentPatients = filtered.slice(firstIndex, lastIndex);

  return (
    <div>

      <h1>Patient Management</h1>

      <h3>Total Patients : {patients.length}</h3>

      <input
        placeholder="Search Patient..."
        value={search}
        onChange={(e) => searchPatient(e.target.value)}
      />

      <br />
      <br />

      <PatientForm
        save={savePatient}
        edit={edit}
      />

      <br />

      <PatientTable
        patients={currentPatients}
        onEdit={setEdit}
        onDelete={removePatient}
      />

      <PatientPagination
        currentPage={currentPage}
        totalPages={Math.ceil(filtered.length / recordsPerPage)}
        next={() => setCurrentPage(currentPage + 1)}
        previous={() => setCurrentPage(currentPage - 1)}
      />

    </div>
  );

}

export default Patients;