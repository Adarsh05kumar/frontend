import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { FaEye } from "react-icons/fa6";
import axios from "axios";
import { ApiFetchFun, deleteEmployee } from "../SliceComponent/ApiFetch";

const EmployeeList = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState("");
  const [search, setSearch] = useState("");

  // Get Data from Redux
  const apiData = useSelector((state) => state.ApidataFetch.Api || []);
  const formData = useSelector((state) => state.employeesdata.list || []);

  // Merge API + Form Data
  const data = [...apiData, ...formData];

  // FETCH EMPLOYEE DATA
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:5000/find");
        dispatch(ApiFetchFun(res.data)); // ✔ Only this
        setLoading(false);
      } catch (error) {
        console.log(error);
        setLoading(false);
      }
    };

    fetchData();
  }, [dispatch]);

  // SEARCH
  const filteredData = data.filter((item) => {
    const text = search.toLowerCase();
    return (
      item.name?.toLowerCase().includes(text) ||
      String(item.id).includes(text) ||
      String(item.joiningDate).includes(text) ||
      String(item.salary).includes(text)
    );
  });

  // SORT
  const sortOrderHandle = () => {
    let filtered = [...filteredData];

    if (sort === "hr") {
      filtered = filtered.filter(
        (item) => item.department?.toLowerCase() === "hr"
      );
    }

    if (sort === "az") {
      filtered.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
    }

    if (sort === "za") {
      filtered.sort((a, b) => (b.name || "").localeCompare(a.name || ""));
    }

    if (sort === "sal_low") {
      filtered.sort((a, b) => Number(a.salary) - Number(b.salary));
    }

    if (sort === "sal_high") {
      filtered.sort((a, b) => Number(b.salary) - Number(a.salary));
    }

    return filtered;
  };

  // VIEW PAGE
  const handleView = (id) => {
    navigate(`/S/${id}`);
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Employee List</h1>

      <div className="text-3xl font-bold mb-6">
        <Link to="/add">←</Link>
      </div>


      {/* SORT */}
      <div className="mb-4">
        <select
          onChange={(e) => setSort(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg"
        >
          <option value="">Sort Employees</option>
          <option value="az">Name A → Z</option>
          <option value="za">Name Z → A</option>
          <option value="sal_low">Salary Low → High</option>
          <option value="sal_high">Salary High → Low</option>
          <option value="hr">HR Department</option>
        </select>
      </div>

      {/* SEARCH */}
      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search employee details..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-1/2 px-4 py-2 border rounded-lg shadow-md"
        />
      </div>

      {loading && (
        <div className="flex justify-center my-10">
          <div className="w-12 h-12 border-4 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
      <div>
        <p><strong>Employee</strong>  {data.length}</p>
      </div>
      <br />
      {!loading && data.length > 0 && (
        <div className="overflow-x-auto shadow-lg rounded-lg w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-blue-600 text-white">
                <th className="p-3">ID</th>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Phone</th>
                <th className="p-3">Joining Date</th>
                <th className="p-3">Details</th>
                <th className="p-3 text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {sortOrderHandle().map((emp) => (
                <tr key={emp.id} className="border-b hover:bg-gray-100">
                  <td className="p-3">{emp.id}</td>
                  <td className="p-3 font-semibold">{emp.name}</td>
                  <td className="p-3">{emp.email}</td>
                  <td className="p-3">{emp.phone}</td>
                  <td className="p-3">{emp.joiningDate}</td>

                  <td
                    className="p-3 cursor-pointer text-blue-600"
                    onClick={() => handleView(emp.id)}
                  >
                    <FaEye />
                  </td>

                  <td className="p-1 text-center">
                    <button
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                      onClick={() => dispatch(deleteEmployee(emp.id))}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!loading && data.length === 0 && (
        <p className="text-center text-gray-600 text-lg mt-6">
          No Employee Data Found.
        </p>
      )}
    </div>
  );
};

export default EmployeeList;
