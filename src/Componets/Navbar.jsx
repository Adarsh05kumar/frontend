import React, { useState } from "react";
import { Link } from "react-router-dom";
import { logout } from "../SliceComponent/authSlice"
import { useDispatch, useSelector } from "react-redux";
const Navbar = () => {
  const [active, setActive] = useState("");
  const dispatch = useDispatch()
  const currentUser = useSelector((state) => state.auth.currentUser);
  const handleSubmit = () => {
    // e.preventDefault();
    dispatch(logout(currentUser));
  };

  const menu = [
    { name: "Dashboard", path: "/dsb" },
    { name: "Employees", path: "/emp" },
    { name: "Add Employee", path: "/add" },
    { name: "Attendance", path: "/attendance" },
  ];

  return (
    <nav className="bg-blue-600 text-white shadow-lg px-6 py-3 flex items-center justify-between">

      {/* Logo */}
      <Link to="/">
        <div className="mt-1 md:mt-0">
          <img
            src="https://cdn-icons-png.flaticon.com/512/906/906349.png"
            alt="dashboard preview"
            className="w-5 md:w-10 drop-shadow-lg"
          />
          {/* <h1 className="text-xl font-bold cursor-pointer">EmployeeMgmt</h1> */}
        </div>

      </Link>

      {/* Menu Items */}
      <ul className="flex gap-6">
        {menu.map((item) => (
          <li
            key={item.name}
            onClick={() => setActive(item.name)}
            className={`cursor-pointer transition-all duration-200 
              ${active === item.name ? "scale-110 text-yellow-300" : ""}
              hover:scale-105 hover:text-yellow-200`}
          >
            <Link to={item.path}>{item.name}</Link>
          </li>
        ))}
      </ul>

      {/* Login Button */}
      <button className="bg-yellow-400 text-black px-4 py-2 rounded-md 
        hover:bg-yellow-300 active:scale-90 transition-all duration-150" onClick={handleSubmit}>
        Logout
      </button>
    </nav>
  );
};

export default Navbar;
