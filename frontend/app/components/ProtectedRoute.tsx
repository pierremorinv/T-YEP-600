import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Définir les types des propriétés du composant ProtectedRoute
interface ProtectedRouteProps {
  roles?: string[];
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ roles, children }) => {
  const { user } = useAuth();
  const location = useLocation();

  /*if (!user) {
    return <Navigate to="/login" state={{ from: location }} />;
  }*/

  /*if (roles && !roles.includes(user.role)) {
    return <Navigate to="/" />;
  }*

  /*if (roles && !roles.includes(user.role)) {
    return <Navigate to="/" />;
  }*/
  console.log("ProtectedRoute: user found");
  console.log("ProtectedRoute: ", user);
  return <>{children}</>;
};

export default ProtectedRoute;
