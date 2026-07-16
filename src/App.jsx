import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import { getCurrentStudent, setCurrentStudent, clearCurrentStudent } from "./api.js";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";

export default function App() {
  const [student, setStudent] = useState(getCurrentStudent());

  function handleLogin(s) {
    setCurrentStudent(s);
    setStudent(s);
  }

  function handleLogout() {
    clearCurrentStudent();
    setStudent(null);
  }

  return (
    <Routes>
      <Route
        path="/"
        element={student ? <Navigate to="/dashboard" replace /> : <Login onLogin={handleLogin} />}
      />
      <Route
        path="/dashboard"
        element={student ? <Dashboard student={student} onLogout={handleLogout} /> : <Navigate to="/" replace />}
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
