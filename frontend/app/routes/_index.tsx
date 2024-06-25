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
  return <NavigationBar />;
  //input field for search state maangmeent
  const [search, setSearch] = useState("");
  //search function
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  return (
    <div>
      <NavigationBar />

      <div className="container">
        <SearchBar
          placeholder="Search"
          value={search}
          onChange={handleSearch}
        />
        <Label color="primary" icon={<Home />}>
          rounded
        </Label>
      </div>
    </div>
  );
}
