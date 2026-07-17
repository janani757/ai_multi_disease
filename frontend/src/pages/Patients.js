import React, { useEffect, useState } from "react";
import PatientForm from "../components/patientform";
import PatientTable from "../components/patienttable";
import Pagination from "../components/pagination";
import {
  getPatients,
  addPatient,
  updatePatient,
  deletePatient,
} from "../services/patientservice";

function Patients() {
  const [patients, setPatients] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [edit, setEdit] = useState(null);
  const [view, setView] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 5;

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    try {
      const res = await getPatients();
      setPatients(res.data);
      setFiltered(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const savePatient = async (data) => {
    try {
      if (edit) {
        await updatePatient(edit.id, data);
        setEdit(null);
      } else {
        await addPatient(data);
      }
      loadPatients();
    } catch (err) {
      console.log(err);
    }
  };

  const removePatient = async (id) => {
    try {
      await deletePatient(id);
      loadPatients();
    } catch (err) {
      console.log(err);
    }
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
    <div className="page-container">

      <h1>Patient Management</h1>

      <input
        type="text"
        placeholder="Search Patient"
        value={search}
        onChange={(e) => searchPatient(e.target.value)}
      />

      <br />
      <br />

      <PatientForm save={savePatient} edit={edit} />

      <br />

      <PatientTable
        patients={currentPatients}
        onEdit={setEdit}
        onDelete={removePatient}
        onView={setView}
      />

      <Pagination
        currentPage={currentPage}
        totalPages={Math.ceil(filtered.length / recordsPerPage)}
        next={() => setCurrentPage((p) => p + 1)}
        previous={() => setCurrentPage((p) => p - 1)}
      />

      {view && (
        <div style={{ marginTop: 20 }}>
          <h2>Patient Profile</h2>
          <p><b>Name:</b> {view.name}</p>
          <p><b>Age:</b> {view.age}</p>
          <p><b>Gender:</b> {view.gender}</p>
          <p><b>Phone:</b> {view.phone}</p>
          <p><b>Email:</b> {view.email}</p>
          <p><b>Blood Group:</b> {view.blood_group}</p>
          <p><b>Address:</b> {view.address}</p>
        </div>
      )}

    </div>
  );
}

export default Patients;