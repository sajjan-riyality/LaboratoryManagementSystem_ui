import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import PatientForm from "../components/PatentForm";
import PatientTable from "../components/PetentTable";
import { getPatients, addPatient, updatePatient, deletePatient } from "../services/localstorageService";

function Patients() {
  const [patients, setPatients] = useState([]);
  const [editingPatient, setEditingPatient] = useState(null);

  useEffect(() => {
    setPatients(getPatients());
  }, []);

  const handleAdd = (patient) => {
    const newPatient = { ...patient, id: Date.now() };
    addPatient(newPatient);
    setPatients(getPatients());
  };

  const handleUpdate = (patient) => {
    updatePatient(patient.id, patient);
    setPatients(getPatients());
    setEditingPatient(null);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this patient?")) {
      deletePatient(id);
      setPatients(getPatients());
    }
  };

  return (
    <>
      <div className="container">
        <h1>Patients</h1>
        <p>Manage registered patients</p>

        <PatientForm onSubmit={editingPatient ? handleUpdate : handleAdd} patient={editingPatient} />
       </div>
    </>
  );
}

export default Patients;
