import React, { useEffect } from "react";
import { Users, UserPlus, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { ApiFetchFun } from "../SliceComponent/ApiFetch";

const Dashboard = () => {
  const dispatch = useDispatch();

  // REDUX STATE
  const data = useSelector((state) => state.ApidataFetch.Api || []);
  const formData = useSelector((state) => state.employeesdata.list || []);
  const dataa = [...data, ...formData];
  // FETCH API ON LOAD
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:5000/find");
        dispatch(ApiFetchFun(res.data)); // Push direct to redux
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, [dispatch]);

  // ================================
  // 📌 DYNAMIC CALCULATIONS
  // ================================

  const totalEmployees = dataa.length;

  // // New joiners (last 7 days)
  // const newJoiners = data.filter((item) => {
  //   const joinDate = new Date(item.joiningDate);
  //   const today = new Date();

  //   const diff = (today - joinDate) / (1000 * 60 * 60 * 24); // convert ms to days
  //   return diff <= 7; // joined within last 7 days
  // }).length;

  // Removed employees (status === "Removed")
  const removedEmployees = data.filter(
    (item) => item.status?.toLowerCase() === "removed"
  ).length;

  // STATS CARD DATA
  const stats = [
    { title: "Total Employees", value: totalEmployees, icon: <Users /> },
    { title: "New Joiners (7 days)", value: `${formData.length}`, icon: <UserPlus /> },
    { title: "Removed Employees", value: removedEmployees, icon: <Trash2 /> },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white p-5 hidden md:block shadow-lg">
        <h2 className="text-xl font-bold mb-6">Dashboard</h2>

        <ul className="space-y-4 text-gray-700">
          <Link to="/emp">
            <li className="hover:text-blue-600 cursor-pointer">Employees</li>
          </Link>
          <Link to="/attendance">
            <li className="hover:text-blue-600 cursor-pointer">Attendance</li>
          </Link>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        <header className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-semibold">Employee Management</h1>

          <Link to="/add">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow">
              + Add Employee
            </button>
          </Link>
        </header>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          {stats.map((s, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-xl shadow flex items-center gap-4"
            >
              <div className="p-4 bg-blue-100 rounded-full text-blue-700">
                {s.icon}
              </div>
              <div>
                <p className="text-gray-600">{s.title}</p>
                <h1 className="text-2xl font-bold">{s.value}</h1>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Content Placeholder */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">Employee Overview</h2>

          <p className="text-gray-600">
            Select a section from the sidebar to manage employee details.
          </p>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
