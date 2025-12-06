import React, { useState } from "react";


const Employee = () => {
  const [attendance, setAttendance] = useState([
    {
      id: 1,
      name: "Amit Kumar",
      date: "2025-12-01",
      status: "Present",
    },
    {
      id: 2,
      name: "Rohan Singh",
      date: "2025-12-01",
      status: "Absent",
    },
    {
      id: 3,
      name: "Priya Sharma",
      date: "2025-12-01",
      status: "Present",
    },
  ]);


  const updateStatus = (id, newStatus) => {
    setAttendance((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: newStatus } : item
      )
    );
  };





  return (
    <div className="p-6 min-h-screen bg-gray-100">

      <h1 className="text-3xl font-bold mb-6 text-center">
        Employee Attendance
      </h1>

      {/* Table */}
      <div className="overflow-x-auto bg-white p-4 rounded-xl shadow">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-blue-600 text-white">
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {attendance.map((emp) => (
              <tr
                key={emp.id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="p-3">{emp.name}</td>
                <td className="p-3">{emp.date}</td>

                <td
                  className={`p-3 font-semibold ${emp.status === "Present" ? "text-green-600" : "text-red-500"
                    }`}
                >
                  {emp.status}
                </td>

                <td className="p-3">
                  <div className="flex gap-2">
                    <button
                      onClick={() => updateStatus(emp.id, "Present")}
                      className="px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600"
                    >
                      Present
                    </button>

                    <button
                      onClick={() => updateStatus(emp.id, "Absent")}
                      className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600"
                    >
                      Absent
                    </button>
                  </div>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default Employee;
