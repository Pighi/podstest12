import { useNavigate } from "react-router-dom";

export default function StudentDashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-green-50">
      <h1 className="text-3xl font-bold text-green-800 mb-10">🌱 Student Dashboard</h1>

      <div className="flex flex-col gap-6">
        <button
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold shadow"
          onClick={() => navigate("/student/add-plant")}
        >
          Add Plant Data
        </button>

        <button
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold shadow"
          onClick={() => navigate("/student/view-plants")}
        >
          View Added Data
        </button>

        <button
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold shadow"
          onClick={() => navigate("/student/profile")}
        >
          View Profile
        </button>
      </div>
    </div>
  );
}
