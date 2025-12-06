import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6 mt-10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">

          {/* Left */}
          <h2 className="text-lg font-semibold mb-4 md:mb-0">
            Employee Management System
          </h2>

          {/* Center Links */}
          <div className="flex space-x-6 text-sm">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <Link to="/emp" className="hover:text-white transition">Employees</Link>
            <Link to="/" className="hover:text-white transition">Tasks</Link>
            <Link to="/lr" className="hover:text-white transition">About</Link>
          </div>

          {/* Right */}
          <p className="text-sm mt-4 md:mt-0">
            © {new Date().getFullYear()} All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
