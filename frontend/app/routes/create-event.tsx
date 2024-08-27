import "../sass/main.css";


import NavigationBar from "../layouts/Navigation";
import { Outlet } from "@remix-run/react";
import ProtectedRoute from "~/components/ProtectedRoute";


export default function CreateEventMainPage() {

  return (
    <ProtectedRoute>
      <NavigationBar />
      <Outlet />
    </ProtectedRoute>
  );
}
