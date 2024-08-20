// import type { MetaFunction } from "@remix-run/node";
import "../sass/main.css";

import NavigationBar from "../layouts/Navigation";
// import { Card } from "../components/card";
// import BDE from "../assets/bde.jpg";
// import Label from "../components/label";
// import SearchBar from "../components/searchBar";
// import { useState } from "react";
// import Checkbox from "../components/checkbox";
// import SignUp from "./signUp";
// import { Star } from "../components/stars";
// import { Button } from "../components/button";

// export const meta: MetaFunction = () => {
//   return {
//     title: "New Remix App",
//     description: "Welcome to Remix!",
//   };
// };

import NavigationBar from "../layouts/Navigation";
// import SignUp from "./signUp";

// import { SelectList } from "../components/SelectList";
export const meta: MetaFunction = () => {
  return [
    { title: "New Remix App" },
    { name: "description", content: "Welcome to Remix!" },
  ];
};


export default function Index() {
  return <NavigationBar />;

}
