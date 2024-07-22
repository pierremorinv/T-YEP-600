import "../sass/main.css";


import NavigationBar from "../layouts/Navigation";
import { Outlet } from "@remix-run/react";


export default function CreateEventMainPage() {

  return (
    <div>
      <NavigationBar />
      <Outlet />
    </div>
  );
}
