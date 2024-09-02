import "../sass/main.css";
import { Link, useNavigate } from "react-router-dom"; // Import useNavigate

import NavigationBar from "../layouts/Navigation";
import { Outlet } from "@remix-run/react";
//location improt
import { useLocation } from "react-router-dom";
import { useEffect } from "react";

export default function CreateEventIndex() {
  const location = useLocation();
  const navigate = useNavigate(); // Initialize useNavigate for redirection

  useEffect(() => {
    navigate("/create-event/image-choice", { replace: true });
  }, []);

  return <div></div>;
}
