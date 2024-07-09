import "../sass/main.css";


import NavigationBar from "../layouts/Navigation";
// import { Card } from "../components/card";
// import BDE from "../assets/bde.jpg";
// import Label from "../components/label";
// import SearchBar from "../components/searchBar";
import { useState } from "react";
import Checkbox from "../components/checkbox";
import { MetaFunction } from "@remix-run/react";
export const meta: MetaFunction = () => {
  return [
    { title: "New Remix App" },
    { name: "description", content: "Welcome to Remix!" },
  ];
};


//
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
  // const bigClass = "__big";
  // const smallClass = "__small";
  return (
    <div>
      <NavigationBar />
      <div className="container">
        {/* <Button className={smallClass} Icon={AddAPhoto} /> */}
        {/* <Button className={bigClass} Icon={PhotoLibrary} /> */}
      </div>
      {/* <Star /> */}
      {/* <SignUp /> */}
      {/* <img src={BDE} alt="BDE" />
      <SearchBar
        placeholder="Search for products"
        value={search}
        onChange={handleSearch}
      />
      <div className="container">
        <Checkbox
          label="Checkbox"
          checked={checked}
          onChange={handleCheckbox}
        /> */}
      {/* </div> */}
    </div>
  );
}
