import React from "react";
import { Navigate } from "react-router-dom";
import { useUserStore } from "../store/userStore";

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: string[]; // e.g. ['admin', 'vendor']
}

export default function ProtectedRoute({
  children,
  allowedRoles,
}: ProtectedRouteProps) {
  const { token, user } = useUserStore();

  // If not logged in
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // If user has no role (yet) or not authorized
  if (allowedRoles && user && !allowedRoles.includes(user.role || "")) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <>{children}</>;
}
