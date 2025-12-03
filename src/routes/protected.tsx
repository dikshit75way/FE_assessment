import type React from "react"
import { Navigate, Outlet } from "react-router-dom"
import { useRBAC } from "../hooks/useRBAC"

import type { UserRole } from "../types/types"

interface ProtectedRouteProps {
  allowedRoles?: UserRole[]
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ allowedRoles = [] }) => {
  const { hasRole } = useRBAC()

  if (allowedRoles.length === 0 || hasRole(allowedRoles)) {
    return <Outlet />
  }

  return <Navigate to="/login" replace />
}

export default ProtectedRoute
