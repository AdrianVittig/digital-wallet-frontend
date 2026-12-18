import { Navigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const context = useAuth();

  if (!context.token) {
    return <Navigate to="/login" />;
  }

  return children;
}
