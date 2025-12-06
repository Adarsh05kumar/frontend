import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const SingleEmploye = () => {
  const { id } = useParams();
  const [data, setData] = useState([]); // single object

  const apidata = async () => {
    try {
      const res = await fetch(`http://localhost:5000/find/${id}`);
      const result = await res.json();

      console.log("API RAW RESULT:", result);

      // ===================================
      // Backend structure: { data: {...} }
      // ===================================
      if (result.data) {
        setData(result.data);
      }
      // If backend returns whole object
      else {
        setData(result);
      }

    } catch (error) {
      console.error("Fetch Error:", error);
    }
  };
  console.log("id", data.id)

  useEffect(() => {
    apidata();
  });

  // if (!data) {
  //   return <p className="text-center mt-10 text-lg">Loading...</p>;
  // }

  return (
    <div className="p-6 bg-gray-100 min-h-screen flex justify-center">
      <div className="bg-white w-full sm:w-3/4 md:w-1/2 lg:w-1/3 p-6 rounded-2xl shadow-lg border">

        <h2 className="text-2xl font-semibold text-center mb-6 text-blue-600">
          Employee Details
        </h2>

        <table className="w-full text-left border-collapse">
          <tbody className="text-gray-700">

            <tr><th className="p-2 border-b">ID</th><td className="p-2 border-b">{data.id}</td></tr>
            <tr><th className="p-2 border-b">Name</th><td className="p-2 border-b">{data.name}</td></tr>
            <tr><th className="p-2 border-b">Email</th><td className="p-2 border-b">{data.email}</td></tr>
            <tr><th className="p-2 border-b">Phone</th><td className="p-2 border-b">{data.phone}</td></tr>
            <tr><th className="p-2 border-b">Age</th><td className="p-2 border-b">{data.age}</td></tr>
            <tr><th className="p-2 border-b">Department</th><td className="p-2 border-b">{data.department}</td></tr>
            <tr><th className="p-2 border-b">Designation</th><td className="p-2 border-b">{data.designation}</td></tr>
            <tr><th className="p-2 border-b">Joining Date</th><td className="p-2 border-b">{data.joiningDate}</td></tr>
            <tr><th className="p-2 border-b">Salary</th><td className="p-2 border-b">₹ {data.salary}</td></tr>
            <tr><th className="p-2 border-b">Status</th><td className="p-2 border-b">{data.status}</td></tr>

          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SingleEmploye;
