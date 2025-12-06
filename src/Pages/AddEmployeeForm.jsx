import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addEmployee } from "../SliceComponent/Addemploye";
// import { ApiFetchFun } from "../SliceComponent/ApiFetch";
import { useNavigate, Link } from "react-router-dom";

const AddEmployeeForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    id: Date.now(),
    name: "",
    email: "",
    phone: "",
    salary: "",
    department: "",
    date: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(addEmployee(form));
    console.log(form)
    // dispatch()        // Save to RTK
    // Send to parent
    localStorage.setItem("user", JSON.stringify(form));
    navigate("/emp");                   // Redirect

    setForm({
      id: Date.now(),
      name: "",
      email: "",
      phone: "",
      salary: "",
      department: "",
      joiningDate: "",
    });
  };

  // useEffect(() => {
  //   FormData(form);
  // },[form,FormData])
  console.log("form datata", form)
  return (
    <div>

      <div className="text-3xl font-bold mr-[50px] mb-6 float-right">
        <Link to="/emp">→</Link>
      </div>

      <div className="max-w-lg mx-auto p-6 shadow-xl rounded-lg bg-white mt-10">
        <h2 className="text-2xl font-bold mb-4 text-center">Add Employee</h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Full Name"
            className="w-full p-2 border rounded"
            required
          />

          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full p-2 border rounded"
          />

          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Phone"
            className="w-full p-2 border rounded"
          />

          <input
            name="salary"
            value={form.salary}
            onChange={handleChange}
            placeholder="Salary"
            className="w-full p-2 border rounded"
          />

          <input
            name="department"
            value={form.department}
            onChange={handleChange}
            placeholder="Department"
            className="w-full p-2 border rounded"
          />

          <input
            name="joiningDate"
            type="date"
            value={form.joiningDate}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded"
          >
            Add Employee
          </button>

        </form>
      </div>

    </div>
  );
};

export default AddEmployeeForm;
