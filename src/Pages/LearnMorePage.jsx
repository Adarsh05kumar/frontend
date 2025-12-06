import React from "react";

const LearnMorePage = () => {
  return (
    <div className="bg-gray-100 min-h-screen">

      {/* HEADER */}
      <section className="bg-blue-700 text-white py-16 px-6 text-center">
        <h1 className="text-4xl font-bold mb-3">About Our Employee Management System</h1>
        <p className="text-lg opacity-90">
          Smart. Fast. Secure. The future of managing your workforce.
        </p>
      </section>

      {/* COMPANY INFO */}
      <section className="px-6 py-12 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-4">Who We Are</h2>
        <p className="text-gray-700 text-lg leading-relaxed">
          We are a modern tech company dedicated to helping businesses manage employees
          efficiently. Our system simplifies operations like attendance, payroll,
          performance tracking, and task monitoring.
          <br /><br />
          Our mission is simple — *Empower your team, automate your workload, and improve
          your company's growth with smart technology.*
        </p>
      </section>

      {/* FEATURES */}
      <section className="bg-white py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">Key Features</h2>

          <div className="grid md:grid-cols-3 gap-6">

            <div className="p-6 bg-gray-100 rounded-xl shadow">
              <h3 className="text-xl font-semibold mb-2">📊 Attendance Tracking</h3>
              <p className="text-gray-600">
                Auto-manage attendance with real-time updates, daily logs, and leave management.
              </p>
            </div>

            <div className="p-6 bg-gray-100 rounded-xl shadow">
              <h3 className="text-xl font-semibold mb-2">👥 Employee Directory</h3>
              <p className="text-gray-600">
                Store complete employee profiles in one place with fast search and filter.
              </p>
            </div>

            <div className="p-6 bg-gray-100 rounded-xl shadow">
              <h3 className="text-xl font-semibold mb-2">💼 Task & Work Reports</h3>
              <p className="text-gray-600">
                Track employee tasks, daily work summary, and productivity analytics.
              </p>
            </div>

            <div className="p-6 bg-gray-100 rounded-xl shadow">
              <h3 className="text-xl font-semibold mb-2">💰 Payroll Automation</h3>
              <p className="text-gray-600">
                Auto-generate salaries, bonuses, deductions, and monthly payslips.
              </p>
            </div>

            <div className="p-6 bg-gray-100 rounded-xl shadow">
              <h3 className="text-xl font-semibold mb-2">🔐 Secure Login Roles</h3>
              <p className="text-gray-600">
                Admin, HR, and Employee level access with strong authorization.
              </p>
            </div>

            <div className="p-6 bg-gray-100 rounded-xl shadow">
              <h3 className="text-xl font-semibold mb-2">📈 Company Growth Insights</h3>
              <p className="text-gray-600">
                Visual analytics help you understand productivity and performance metrics.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* HOW WORKERS WORK */}
      <section className="py-12 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-center">How Our Employees Work</h2>

        <div className="grid md:grid-cols-2 gap-10 items-center">

          <div>
            <h3 className="text-2xl font-semibold mb-4">Smart Workflow System</h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              Our team follows a structured workflow to maximise productivity.
              <br /><br />
              ✓ Daily attendance & status updates
              ✓ Task assignment by team leads
              ✓ Progress tracking in real-time
              ✓ Weekly performance review
              ✓ Automated reporting system
            </p>
          </div>

          <img
            src="https://blogimage.vantagecircle.com/content/images/2024/05/Examples-of-company-culture.png"
            className="rounded-xl shadow"
            alt="Work Culture"
          />
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="bg-gray-200 py-14 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">FAQ</h2>

          <div className="space-y-5">

            <div className="bg-white p-5 rounded-lg shadow">
              <h3 className="text-xl font-semibold mb-2">1. What is this system used for?</h3>
              <p className="text-gray-600">
                This system helps companies manage employees, track work, and automate HR tasks.
              </p>
            </div>

            <div className="bg-white p-5 rounded-lg shadow">
              <h3 className="text-xl font-semibold mb-2">2. Can employees login separately?</h3>
              <p className="text-gray-600">
                Yes, you can assign roles such as Admin, HR Manager, and Employee.
              </p>
            </div>

            <div className="bg-white p-5 rounded-lg shadow">
              <h3 className="text-xl font-semibold mb-2">3. Is my data secure?</h3>
              <p className="text-gray-600">
                Absolutely! We use encrypted databases with role-based access.
              </p>
            </div>

            <div className="bg-white p-5 rounded-lg shadow">
              <h3 className="text-xl font-semibold mb-2">4. Can this system be customized?</h3>
              <p className="text-gray-600">
                Yes, every module can be customized based on your business needs.
              </p>
            </div>

          </div>
        </div>
      </section>



    </div>
  );
};

export default LearnMorePage;
