import { Navigate, Outlet } from "react-router-dom";

interface ProtectedRouteProps {
  isAuthenticated: boolean;
}

export const ProtectedRoute = ({ isAuthenticated }: ProtectedRouteProps) => {

    console.log("=== Gränsvakt===");
  if (!isAuthenticated) {
    console.log("=== Åtkomst nekad! Go back to the shadows ===");
    return <Navigate to="/" replace />;
  }
  console.log("=== Protected route ===");
  return <Outlet />;
};
