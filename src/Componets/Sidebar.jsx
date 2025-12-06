import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const menu = [
    { name: "Dashboard", path: "/dsb" },
    { name: "Employees", path: "/emp" },
    { name: "Add Employee", path: "/add" },
    { name: "Attendance", path: "/attendance" },
  ];

  return (
    <div className="w-60 h-screen bg-blue-700 text-white p-5 shadow-lg flex flex-col gap-6">
      {/* Logo */}
      <h1 className="text-2xl font-bold mb-4">EmployeeMgmt</h1>

      {/* Menu */}
      <ul className="flex flex-col gap-3">
        {menu.map((item) => (
          <li key={item.name}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `block px-4 py-2 rounded-md transition-all duration-200
                ${isActive ? "bg-blue-900 scale-105 text-yellow-300" : "hover:bg-blue-800 hover:scale-105 hover:text-yellow-200"}`
              }
            >
              {item.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
