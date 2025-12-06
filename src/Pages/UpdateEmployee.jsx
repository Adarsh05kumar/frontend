import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { updateEmployee } from "../SliceComponent/ApiFetch";

const UpdateEmployee = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    salary: "",
    department: "",
    joiningDate: "",
  });

  useEffect(() => {
    const fetchEmp = async () => {
      const res = await axios.get(`http://localhost:5000/find/${id}`);
      setForm(res.data.data);
    };
    fetchEmp();
  }, [id]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.put(`http://localhost:5000/update/${id}`, form);
    dispatch(updateEmployee({ id, ...form }));

    navigate("/emp");
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-white rounded-xl shadow mt-10">
      <h1 className="text-2xl font-bold mb-4 text-center">Update Employee</h1>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input name="name" value={form.name} onChange={handleChange}
          placeholder="Name" className="w-full p-2 border rounded" />

        <input name="email" value={form.email} onChange={handleChange}
          placeholder="Email" className="w-full p-2 border rounded" />

        <input name="phone" value={form.phone} onChange={handleChange}
          placeholder="Phone" className="w-full p-2 border rounded" />

        <input name="salary" value={form.salary} onChange={handleChange}
          placeholder="Salary" className="w-full p-2 border rounded" />

        <input name="department" value={form.department} onChange={handleChange}
          placeholder="Department" className="w-full p-2 border rounded" />

        <input type="date" name="joiningDate" value={form.joiningDate}
          onChange={handleChange} className="w-full p-2 border rounded" />

        <button className="w-full bg-blue-600 text-white py-2 rounded">
          Update
        </button>
      </form>
    </div>
  );
};

export default UpdateEmployee;
