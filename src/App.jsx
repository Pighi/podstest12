import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import AdminManageStudents from "./pages/AdminManageStudents";   // 👈 Add this
import AdminAssignPlants from "./pages/AdminAssignPlants";       // 👈 Add this
import AdminViewObservations from "./pages/AdminViewObservations"; // 👈 Add this
import StudentDashboard from "./pages/StudentDashboard";
import StudentAddPlant from "./pages/StudentAddPlant";
import StudentViewPlants from "./pages/StudentViewPlants";
import StudentProfile from "./pages/StudentProfile";  // 👈 Add this

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/manage-students" element={<AdminManageStudents />} />
<Route path="/admin/assign-plants" element={<AdminAssignPlants />} />
<Route path="/admin/view-observations" element={<AdminViewObservations />} />
<Route path="/student" element={<StudentDashboard />} />
<Route path="/student/add-plant" element={<StudentAddPlant />} />
<Route path="/student/view-plants" element={<StudentViewPlants />} />
<Route path="/student/profile" element={<StudentProfile />} />

    </Routes>
  );
}

export default App;
