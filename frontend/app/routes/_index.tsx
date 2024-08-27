import "../sass/main.css";


import NavigationBar from "../layouts/Navigation";
// import { Card } from "../components/card";
// import BDE from "../assets/bde.jpg";
// import Label from "../components/label";
// import SearchBar from "../components/searchBar";
import { useState } from "react";
import Checkbox from "../components/checkbox";
import { MetaFunction, Navigate } from "@remix-run/react";
export const meta: MetaFunction = () => {
  return [
    { title: "New Remix App" },
    { name: "description", content: "Welcome to Remix!" },
  ];
};
// Component Select List
// const items = ["React", "Vue", "Angular", "Svelte", "Ember"];
// const listName = "Select Something";




export default function Index() {
  return <Navigate to="/login"  />;
}
