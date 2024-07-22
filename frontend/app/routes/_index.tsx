import "../sass/main.css";


import NavigationBar from "../layouts/Navigation";
// import { Card } from "../components/card";
// import BDE from "../assets/bde.jpg";
// import Label from "../components/label";
// import SearchBar from "../components/searchBar";
import { useState } from "react";
import Checkbox from "../components/checkbox";
export const meta: MetaFunction = () => {
  return [
    { title: "New Remix App" },
    { name: "description", content: "Welcome to Remix!" },
  ];
};

<<<<<<< HEAD
//
export default function Index() {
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
        <Card>
          <Card.Image src={BDE} alt="BDE Image" /> {/* Add alt prop here */}
          <Card.Content>
            <Card.Content.Date>12th August 2021</Card.Content.Date>
            <div className="card__content__info">
              <Card.Content.Title>Beach Cleanup</Card.Content.Title>
              <Card.Content.Time>10:00 AM - 2:00 PM</Card.Content.Time>
              <Card.Content.Location>Beach, Lagos</Card.Content.Location>
            </div>
          </Card.Content>
        </Card>
      </div>
    </div>
  );
=======
export default function Index() {
  return <NavigationBar />;
>>>>>>> 0eb5444 (card componenet done)
}
