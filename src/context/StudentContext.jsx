import { createContext, useState } from "react";

export const StudentContext = createContext();

export default function StudentProvider({ children }) {
  const [student, setStudent] = useState({
    name: "John Doe",
    email: "john@student.com"
  }); // Will be replaced with actual login info
  const [observations, setObservations] = useState([]);

  return (
    <StudentContext.Provider value={{ student, setStudent, observations, setObservations }}>
      {children}
    </StudentContext.Provider>
  );
}
