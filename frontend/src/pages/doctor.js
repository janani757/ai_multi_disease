import React, { useEffect, useState } from "react";

import DoctorForm from "../components/doctorform";
import DoctorTable from "../components/doctortable";
import DoctorPagination from "../components/doctorpagination";

import {
  getDoctors,
  addDoctor,
  updateDoctor,
  deleteDoctor,
} from "../services/doctorservice";

function Doctor() {

  const [doctors, setDoctors] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [search, setSearch] = useState("");

  const [edit, setEdit] = useState(null);

  const [view, setView] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);

  const recordsPerPage = 5;

  useEffect(() => {
    loadDoctors();
  }, []);

  const loadDoctors = async () => {
    try {

      const res = await getDoctors();

      setDoctors(res.data);

      setFiltered(res.data);

    } catch (err) {

      console.log(err);

    }
  };

  const searchDoctor = (value) => {

    setSearch(value);

    const result = doctors.filter((doctor) =>
      doctor.name.toLowerCase().includes(value.toLowerCase())
    );

    setFiltered(result);

    setCurrentPage(1);
  };

  const saveDoctor = async (data) => {

    try {

      if (edit) {

        await updateDoctor(edit.id, data);

        setEdit(null);

      } else {

        await addDoctor(data);

      }

      loadDoctors();

    } catch (err) {

      console.log(err);

    }

  };

  const removeDoctor = async (id) => {

    try {

      await deleteDoctor(id);

      loadDoctors();

    } catch (err) {

      console.log(err);

    }

  };

  const lastIndex = currentPage * recordsPerPage;

  const firstIndex = lastIndex - recordsPerPage;

  const currentDoctors = filtered.slice(firstIndex, lastIndex);

  const totalPages = Math.max(
    1,
    Math.ceil(filtered.length / recordsPerPage)
  );

  return (

    <div>

      <h1>Doctor Management</h1>

      <input
        placeholder="Search Doctor"
        value={search}
        onChange={(e) => searchDoctor(e.target.value)}
      />

      <br />
      <br />

      <DoctorForm
        save={saveDoctor}
        edit={edit}
      />

      <br />

      <DoctorTable
        doctors={currentDoctors}
        onEdit={setEdit}
        onDelete={removeDoctor}
        onView={setView}
      />

      <DoctorPagination
        currentPage={currentPage}
        totalPages={totalPages}
        next={() =>
          currentPage < totalPages &&
          setCurrentPage(currentPage + 1)
        }
        previous={() =>
          currentPage > 1 &&
          setCurrentPage(currentPage - 1)
        }
      />

      {view && (

        <div>

          <h2>Doctor Profile</h2>

          <p>Name : {view.name}</p>

          <p>Specialization : {view.specialization}</p>

          <p>Experience : {view.experience}</p>

          <p>Phone : {view.phone}</p>

          <p>Email : {view.email}</p>

          <p>Availability : {view.availability}</p>

        </div>

      )}

    </div>

  );
}

export default Doctor;