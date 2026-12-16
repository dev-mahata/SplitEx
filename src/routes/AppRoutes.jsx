import { Routes, Route, Navigate } from "react-router";
import Dashboard from "../pages/Dashboard";
import Layout from "../components/layout/Layout";

function AppRoutes() {
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={<Navigate to="/dashboard" replace />}
        />
        <Route element={<Layout />}>
          <Route
            path="/dashboard"
            element={<Dashboard />}
          />
        </Route>
      </Routes>
    </>
  );
}

export default AppRoutes;
