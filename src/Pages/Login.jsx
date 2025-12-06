import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login, } from "../SliceComponent/authSlice";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const error = useSelector((state) => state.auth.error);
  const currentUser = useSelector((state) => state.auth.currentUser);

  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login(form));
  };

  // Navigate if user is logged in
  useEffect(() => {
    if (currentUser) {
      navigate("/"); // or "/loginpage"
    }
  }, [currentUser, navigate]);

  return (
    <div className="p-6 max-w-md mx-auto mt-20 bg-white rounded-xl shadow">
      <h2 className="text-2xl font-bold text-center mb-6">Login</h2>
      {error && <p className="text-red-600">{error}</p>}
      <form onSubmit={handleSubmit} >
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
          Login
        </button>

        <Link to="/singup" className="block mt-3 text-center text-blue-600">
          Create an account
        </Link>
      </form>
    </div>
  );
};

export default Login;
