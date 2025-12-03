import type React from "react"
import { useRBAC } from "../hooks/useRBAC"
import type { UserRole } from "../types/types"

// HOC (Higher-Order Component) for role-based access control
interface WithRoleProtectionProps {
  allowedRoles: UserRole[]
}

export const withRoleProtection = <P extends object>(
  Component: React.ComponentType<P>,
  allowedRoles: UserRole[],
): React.FC<P> => {
  return (props: P) => {
    const { hasRole } = useRBAC()

    if (!hasRole(allowedRoles)) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-2">Access Denied</h1>
            <p className="text-muted-foreground">You don't have permission to access this page.</p>
          </div>
        </div>
      )
    }

    return <Component {...props} />
  }
}

// Usage example:
// const ProtectedAdminPage = withRoleProtection(AdminPage, ['admin']);
