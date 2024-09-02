import "../sass/main.css";
import NavigationBar from "../layouts/Navigation";
// import { Card } from "../components/card";
// import BDE from "../assets/bde.jpg";
// import Label from "../components/label";
// import SearchBar from "../components/searchBar";
import { useEffect, useState } from "react";
import Checkbox from "../components/checkbox";
import { MetaFunction, Navigate } from "@remix-run/react";
import { useAuth } from "~/context/AuthContext";
import axios from "axios";
export const meta: MetaFunction = () => {
  return [
    { title: "New Remix App" },
    { name: "description", content: "Welcome to Remix!" },
  ];
};

export default function Index() {
  const { user, login } = useAuth();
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

  console.log("index");
  console.log(user);
  if (!isLoading) {
    if (user === null) {
      return <Navigate to="/login" />;
    } else if (user.role === "admin") {
      return <Navigate to="/back_office-events" />;
    } else {
      return <Navigate to="/homePage" />;
    }
  }
}
