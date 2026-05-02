import { Toaster } from "react-hot-toast";
import { Route, Routes, Navigate } from "react-router-dom";

// Component Imports
import Layout from "./pages/Layout";
import LoginForm from "./components/LoginForm";
import LoginLanding from "./pages/LoginLanding";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Attendance from "./pages/Attendance";
import Leave from "./pages/Leave";
import Payslips from "./pages/Payslips";
import Settings from "./pages/Settings";
import PrintPayslip from "./pages/PrintPayslip";

const App = () => {
  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />
      <Routes>
        {/* --- Public Routes --- */}
        <Route path="/login" element={<LoginLanding />} />
        
        <Route 
          path="/login/admin" 
          element={
            <LoginForm 
              role="admin" 
              title="Admin Portal" 
              subtitle="Sign in to manage the Organization" 
            />
          } 
        />
        
        <Route 
          path="/login/employee" 
          element={
            <LoginForm 
              role="employee" 
              title="Employee Portal" 
              subtitle="Sign in to access your account" 
            />
          } 
        />

        {/* --- Protected Routes (Inside Sidebar/Navbar Layout) --- */}
        <Route element={<Layout />}>
          {/* Automatically redirect "/" to "/dashboard" */}
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/leave" element={<Leave />} />
          <Route path="/payslips" element={<Payslips />} />
          <Route path="/settings" element={<Settings />} />
        </Route>

        {/* --- Full Screen Routes (No Layout) --- */}
        <Route path="/print/payslips/:id" element={<PrintPayslip />} />

        {/* --- 404 Redirect --- */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </>
  );
};

export default App;