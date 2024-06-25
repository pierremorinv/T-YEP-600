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
  return (
    <div>
      <NavigationBar />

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
}
