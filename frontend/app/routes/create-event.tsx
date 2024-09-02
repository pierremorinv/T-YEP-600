import "../sass/main.css";

import { Link, useNavigate } from "react-router-dom"; // Import useNavigate

import NavigationBar from "../layouts/Navigation";
import { Outlet } from "@remix-run/react";
import ProtectedRoute from "~/components/ProtectedRoute";




export default function CreateEventMainPage() {
  

  return (
    <>
      <NavigationBar />
      <Outlet />
    </>
  );
}
