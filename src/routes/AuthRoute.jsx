import { Navigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

export const AuthRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="animate-pulse text-gray-600">Loading...</p>
      </div>
    );

  if (user) {
    return <Navigate to="/" replace />;
  }

  return children;
};
