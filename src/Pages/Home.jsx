import React from "react";
import { Users, Clock, BarChart3, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="bg-gray-50 min-h-screen">

      {/* ---------------- HERO SECTION ---------------- */}
      <section className="flex flex-col md:flex-row items-center justify-between px-8 md:px-16 py-20">

        <div className="max-w-xl">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Smart Employee
            <span className="text-blue-600"> Management System</span>
          </h1>

          <p className="text-gray-600 mt-4 text-lg">
            Manage employees, attendance, payroll and performance with one
            powerful dashboard. Fast, secure and 100% responsive our team...❤️
          </p>

          <div className="mt-6 flex gap-4">
            <Link to={'/add'}>

              <button className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 cursor-pointer">
                Get Started
              </button>
            </Link>
            <Link to={'/lr'}>

              <button className="px-6 py-3 bg-white border border-gray-300 rounded-xl shadow hover:bg-gray-100 cursor-pointer">
                Learn More
              </button>
            </Link>
          </div>
        </div>

        <div className="mt-10 md:mt-0">
          <img
            src="https://cdn-icons-png.flaticon.com/512/906/906349.png"
            alt="dashboard preview"
            className="w-72 md:w-96 drop-shadow-lg"
          />
        </div>
      </section>

      {/* ---------------- FEATURES SECTION ---------------- */}
      <section className="px-8 md:px-16 py-16 bg-white">
        <h2 className="text-3xl font-bold text-center">Why Choose Our System?</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">



          <Link to={'/emp'} className=" cursor-pointer">

            <FeatureCard
              icon={<Users size={36} />}
              title="Employee Records"
              desc="Manage all employee data in a single, organized place."
            />
          </Link>

          <Link to={'/attendance'} className=" cursor-pointer ">

            <FeatureCard
              icon={<Clock size={36} />}
              title="Attendance Tracking"
              desc="Track daily attendance & leave with automation."
            />
          </Link>
          <FeatureCard
            icon={<BarChart3 size={36} />}
            title="Performance Reports"
            desc="Generate detailed performance analytics instantly."
          />

          <FeatureCard
            icon={<ShieldCheck size={36} />}
            title="Secure System"
            desc="Top-notch security with encrypted data protection."
          />

        </div>
      </section>

      {/* ---------------- CTA SECTION ---------------- */}
      <section className="text-center px-8 py-20 bg-blue-600 text-white">
        <h2 className="text-4xl font-bold">Ready to Manage Your Employees?</h2>
        <p className="text-lg mt-3">
          Start your journey with our powerful Employee Management System today.
        </p>


        <Link to={'/emp'} className=" cursor-pointer">
          <button className="mt-6 px-8 py-3 bg-white text-blue-700 font-semibold rounded-xl shadow hover:bg-gray-100 cursor-pointer">
            Get Started Now
          </button>
        </Link>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }) => (
  <div className="bg-gray-100 p-6 rounded-2xl text-center shadow hover:shadow-lg transition">
    <div className="flex justify-center text-blue-600 mb-4">{icon}</div>
    <h3 className="text-xl font-semibold mb-2">{title}</h3>
    <p className="text-gray-600">{desc}</p>
  </div>
);

export default Home;
