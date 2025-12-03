import type React from "react"
import { Suspense, lazy } from "react"
import { Routes, Route, Navigate } from "react-router-dom"
import ProtectedRoute from "./protected"
import LoadingSpinner from "../components/common/LoadingSpinner"
import MainLayout from "../components/layout/MainLayout"

// Lazy loaded routes for code splitting
const Login = lazy(() => import("../pages/Login"))
const Dashboard = lazy(() => import("../pages/Dasboad"))
const BookAppointment = lazy(() => import("../pages/BookAppointment"))
const AppointmentHistory = lazy(() => import("../pages/AppointmentHistory"))
const StaffManagement = lazy(() => import("../pages/StaffManagement"))
const UserProfile = lazy(() => import("../pages/Profile"))
const AdminDashboard = lazy(() => import("../pages/AdminDashboard"))

// Wrapper component for protected routes with layout
const ProtectedWithLayout: React.FC<{ element: React.ReactNode }> = ({ element }) => <MainLayout>{element}</MainLayout>

const AppRoutes = () => {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        <Route path="/login" element={<Login />} />

        {/* Protected client routes */}
         <Route element={<ProtectedRoute allowedRoles={["client", "admin" , 'staff']} />}>
          <Route path="/appointments" element={<ProtectedWithLayout element={<AppointmentHistory />} />} />
          <Route path="/profile" element={<ProtectedWithLayout element={<UserProfile />} />} />
        </Route>
        <Route element={<ProtectedRoute allowedRoles={["client", "admin" ]} />}>
          <Route path="/book-appointment" element={<ProtectedWithLayout element={<BookAppointment />} />} />
          <Route path="/appointments" element={<ProtectedWithLayout element={<AppointmentHistory />} />} />
          <Route path="/profile" element={<ProtectedWithLayout element={<UserProfile />} />} />
        </Route>


        {/* Protected staff routes */}
        <Route element={<ProtectedRoute allowedRoles={["staff", "admin"]} />}>
          <Route path="/staff/dashboard" element={<ProtectedWithLayout element={<Dashboard />} />} />
        </Route>

        {/* Protected admin routes */}
        <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
          <Route path="/admin" element={<ProtectedWithLayout element={<AdminDashboard />} />} />
          <Route path="/admin/staff" element={<ProtectedWithLayout element={<StaffManagement />} />} />
        </Route>

        <Route path="/" element={<Navigate to="/book-appointment" replace />} />
        <Route path="*" element={<Navigate to="/book-appointment" replace />} />
      </Routes>
    </Suspense>
  )
}

export default AppRoutes
