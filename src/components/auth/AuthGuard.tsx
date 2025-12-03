"use client"

import type React from "react"
import { Navigate } from "react-router-dom"
import { useAuth } from "../../hooks/useAuth"
import LoadingSpinner from "../common/LoadingSpinner"

interface AuthGuardProps {
  children: React.ReactNode
}

// HOC pattern for protecting components
const withAuthGuard = <P extends object>(Component: React.ComponentType<P>): React.FC<P> => {
  return (props: P) => {
    const { isAuthenticated, isLoading } = useAuth()

    if (isLoading) {
      return <LoadingSpinner />
    }

    if (!isAuthenticated) {
      return <Navigate to="/login" replace />
    }

    return <Component {...props} />
  }
}

// Render Props pattern for authentication
export const AuthConsumer: React.FC<{
  children: (auth: ReturnType<typeof useAuth>) => React.ReactNode
}> = ({ children }) => {
  const auth = useAuth()
  return <>{children(auth)}</>
}

export const AuthGuard: React.FC<AuthGuardProps> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return <LoadingSpinner />
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return <>{children}</>
}

export default withAuthGuard
