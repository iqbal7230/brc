import React from "react";
import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Navbar from "./components/Navbar";
// import ProtectedRoute from "./components/ProtectedRoute";
import ProjectForm from "./pages/ProjectForm";
import ProjectDetail from "./pages/ProjectDetail";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/ProjectForm" element={<ProjectForm />} />
        <Route path="/ProjectDetail" element={<ProjectDetail />} />


        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
    
              <Dashboard />
            
          }
        />
        <Route
          path="/admin"
          element={
            
              <AdminDashboard />
            
          }
        />
      </Routes>
    </>
  );
}

export default App;
