import React from "react";
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from "./Componets/Navbar";
import Sidebar from "./Componets/Sidebar";
import Home from "./Pages/Home";
import Footer from "./Pages/Footer";
import EmployeeList from "./Componets/EmployeeList";
import AddEmployeeForm from "./Pages/AddEmployeeForm";
import Dashboard from "./Pages/Dashbord";
import Employee from "./Pages/Employee";
import LearnMorePage from "./Pages/LearnMorePage";
import SingleEmploye from "./Pages/SingleEmploye";
import EmloyeeRedux from "./Pages/EmloyeeRedux";
import UpdateEmployee from "./Pages/UpdateEmployee";
import Login from "./Pages/Login";
import Singup from "./Pages/Singup";
import ProtectedRoute from "./Pages/ProtectedRoute";
// import { useState } from "react";


const App = () => {

  // const [form, setForm] = useState([])
  // console.log("form data", form.length)
  // const fundata = (data) => {
  //   setForm(data)
  // }
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>

        <Route path="/s" element={
          <ProtectedRoute>
            <Sidebar />
          </ProtectedRoute>

        } />
        <Route path="/" element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>

        } />
        <Route path="/emp" element={
          <ProtectedRoute>
            <EmployeeList />
          </ProtectedRoute>

        } />
        <Route path="/add" element={
          <ProtectedRoute>
            <AddEmployeeForm />
          </ProtectedRoute>

        } />
        <Route path="/dsb" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>

        } />
        <Route path="/attendance" element={
          <ProtectedRoute>
            <Employee />
          </ProtectedRoute>

        } />
        <Route path="/lr" element={
          <ProtectedRoute>
            <LearnMorePage />
          </ProtectedRoute>

        } />
        <Route path="/S/:id" element={
          <ProtectedRoute>
            <SingleEmploye />
          </ProtectedRoute>

        } />
        <Route path="/m" element={

          <EmloyeeRedux />
        } />
        <Route path="/up" element={
          <UpdateEmployee />} />
        <Route path="/login" element={<Login />} />
        <Route path="/singup" element={<Singup />} />
      </Routes>
      <Footer />
    </BrowserRouter>





  );
};

export default App;
