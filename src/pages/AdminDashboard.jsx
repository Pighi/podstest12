import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-green-50 p-10">
      <h1 className="text-3xl font-bold text-green-800 mb-6">🌿 Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          className="bg-white p-6 rounded-xl shadow hover:shadow-lg cursor-pointer"
          onClick={() => navigate("/admin/manage-students")}
        >
          <h2 className="text-xl font-semibold text-green-700">Manage Students</h2>
          <p className="text-sm text-gray-600 mt-2">View or edit registered students.</p>
        </div>
        <div
          className="bg-white p-6 rounded-xl shadow hover:shadow-lg cursor-pointer"
          onClick={() => navigate("/admin/assign-plants")}
        >
          <h2 className="text-xl font-semibold text-green-700">Assign Plants</h2>
          <p className="text-sm text-gray-600 mt-2">Assign plants to students for observation.</p>
        </div>
        <div
          className="bg-white p-6 rounded-xl shadow hover:shadow-lg cursor-pointer"
          onClick={() => navigate("/admin/view-observations")}
        >
          <h2 className="text-xl font-semibold text-green-700">View Observations</h2>
          <p className="text-sm text-gray-600 mt-2">Review collected observation data.</p>
        </div>
      </div>
    </div>
  );
}
