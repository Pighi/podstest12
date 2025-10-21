import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

export default function StudentProfile() {
    
  const student = {
    name: "John Doe",
    email: "john@student.com"
  }; // Replace with backend data later

  return (
    <div className="min-h-screen p-10 bg-green-50">
      <h1 className="text-3xl font-bold text-green-800 mb-6">Profile</h1>
      <div className="bg-white p-6 rounded-xl shadow-md">
        <p><strong>Name:</strong> {student.name}</p>
        <p><strong>Email:</strong> {student.email}</p>
      </div>
    </div>
  );
}
