import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "../components/common/ProtectedRoute";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import Dashboard from "../pages/dashboard/Dashboard";
import Upload from "../pages/upload/Upload";
import Forecast from "../pages/forecast/Forecast";
import Congestion from "../pages/congestion/Congestion";
import Alerts from "../pages/alerts/Alerts";
import Recommendations from "../pages/recommendations/Recommendations";
import Anomalies from "../pages/anomalies/Anomalies";
import Simulation from "../pages/simulation/Simulation";


export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}
        <Route
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/" element={<Dashboard />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/forecast" element={<Forecast />} />
          <Route path="/congestion" element={<Congestion />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/recommendations" element={<Recommendations />} />
          <Route path="/anomalies" element={<Anomalies />} />
          <Route path="/simulation" element={<Simulation />} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}