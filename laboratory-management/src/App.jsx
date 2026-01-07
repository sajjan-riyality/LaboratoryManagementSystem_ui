import { useState } from 'react'
import './App.css'
import "./styles/main.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Patients from "./pages/Patients";
import PatientList from "./components/Petent";
import Reports from "./pages/Reports"
import Tests from "./pages/Tests"


import Layout from "./components/Layout";
function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        
        {/* All protected pages share the Layout */}
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/patients/*" element={<Patients />} />
          <Route path="/patients/list" element={<PatientList />} />
          <Route path="/tests" element={<Tests />} />
          <Route path="/reports" element={<Reports />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App
