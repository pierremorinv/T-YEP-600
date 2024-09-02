import React, { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "axios";

// Définir les types des propriétés du composant ProtectedRoute
interface ProtectedRouteProps {
  roles?: string[];
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ roles, children }) => {
  const { user, login } = useAuth();
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    console.log("ProtectedRoute: useEffect");
    axios
      .get("http://localhost:3000/users")
      .then((res) => {
        console.log("Login page");
        console.log(res);

        login({ role: res.data.role, isConnected: true });
        console.log("User: ", user);
        //setUsers(res.data.users);
      })
      .catch((error) => {
        if (error.response.status === 401) {
          console.log("Unauthorized");
          login(null);
        }
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  if (!user && !isLoading) {
    console.log("ProtectedRoute: user not found");
    console.log("ProtectedRoute: ", user);
    return <Navigate to="/login" state={{ from: location }} />;
  }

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
