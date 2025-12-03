"use client"

import { useSelector } from "react-redux"
import { useCallback } from "react"
import type { RootState } from "../store"
import type { UserRole } from "../types/types"

const rolePermissions: Record<UserRole, string[]> = {
  admin: ["view_all_appointments", "manage_staff", "manage_services", "view_reports", "manage_users"],
  staff: ["view_own_appointments", "update_own_appointments", "view_clients"],
  client: ["view_own_appointments", "book_appointment", "cancel_appointment"],
}

export const useRBAC = () => {
  const user = useSelector((state: RootState) => state.auth.user)

  const hasPermission = useCallback(
    (permission: string): boolean => {
      if (!user) return false
      return rolePermissions[user.role]?.includes(permission) || false
    },
    [user],
  )

  const hasRole = useCallback(
    (role: UserRole | UserRole[] | string): boolean => {
      if (!user) return false
      if (Array.isArray(role)) {
        return role.includes(user.role)
      }
      return user.role === role
    },
    [user],
  )

  const can = useCallback(
    (action: string): boolean => {
      return hasPermission(action)
    },
    [hasPermission],
  )

  return { hasPermission, hasRole, can, userRole: user?.role }
}
