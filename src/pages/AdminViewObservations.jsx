import { useNavigate } from "react-router-dom";

export default function AdminViewObservations() {
  const navigate = useNavigate();

  return (
    <div className="p-10 min-h-screen bg-green-50">
      <h1 className="text-2xl font-bold text-green-800 mb-6">View Observations</h1>
      <p className="mb-4">Here you can review all students' plant observations.</p>
      <button
        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded mb-2"
        onClick={() => navigate("/admin")}
      >
        Back to Dashboard
      </button>
      {/* Later you can add a table or list of observations */}
    </div>
  );
}
