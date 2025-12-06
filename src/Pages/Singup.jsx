import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { singup } from "../SliceComponent/authSlice";
import { Link, useNavigate } from "react-router-dom";

const Singup = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const error = useSelector((state) => state.auth.error);
  const currentUser = useSelector((state) => state.auth.currentUser);

  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(singup(form));
  };

  // Navigate to login (or dashboard) if signup is successful
  useEffect(() => {
    if (currentUser) {
      navigate("/login"); // or "/login page"
    }
  }, [currentUser, navigate]);

  return (
    <div className="p-6 max-w-md mx-auto mt-20 bg-white rounded-xl shadow">
      <h2 className="text-2xl font-bold text-center mb-6">Signup</h2>
      {error && <p className="text-red-600">{error}</p>}
      <form onSubmit={handleSubmit} >
        <input
          type="text"
          placeholder="Name"
          className="w-full p-2 mb-3 border rounded"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 mb-3 border rounded"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 mb-3 border rounded"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />
        <button className="w-full p-2 bg-blue-600 text-white rounded">
          Singup
        </button>
        <Link to="/login" className="block mt-3 text-center text-blue-600">
          Already have an account? Login
        </Link>
      </form>
    </div>
  );
};

export default Singup;
