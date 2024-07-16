// import type { MetaFunction } from "@remix-run/node";
import "../sass/main.css";
// import Home from "@material-symbols/svg-400/outlined/home.svg?react";
// import AddAPhoto from "@material-symbols/svg-400/outlined/add_a_photo.svg?react";
// import PhotoLibrary from "@material-symbols/svg-400/outlined/photo_library.svg?react";

import NavigationBar from "../layouts/Navigation";
// import { Card } from "../components/card";
// import BDE from "../assets/bde.jpg";
// import Label from "../components/label";
// import SearchBar from "../components/searchBar";
// import { useState } from "react";
// import Checkbox from "../components/checkbox";
import SignUp from "./signUp";
import { Star } from "../components/stars";
import HomePageUser from "~/feautres/HomePageUser";
import { CreateEvent } from "~/feautres/createEvent";
import { EventDetails } from "~/feautres/createEvent/components/EventDetails";

// export const meta: MetaFunction = () => {
//   return {
//     title: "New Remix App",
//     description: "Welcome to Remix!",
//   };
// };

export default function Index() {
  // input field for search state management
  // const [search, setSearch] = useState("");
  // // search function
  // const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   setSearch(e.target.value);
  // };

  // checkbox state management
  // const [checked, setChecked] = useState(false);
  // // checkbox function
  // const handleCheckbox = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   console.log(e.target.checked);
  //   setChecked(e.target.checked);
  // };

  return (
    <div>
      <NavigationBar />
      <EventDetails />
    </div>
  );
}
