import { useState } from "react";
import CategoriesEvent from "./components/Categories";
import EventsComponent from "./components/Events";
import Header from "./components/Header";

export default function HomePageUser() {

  //state for categorie choosen send by categories Event component and i give it to EventsComponent
  const [categorieChoosen, setCategorieChoosen] = useState<string>("");

  return (
    <div className="home">
      <Header />
      <CategoriesEvent setCategorieChoosen={
        (categorie: string) => setCategorieChoosen(categorie)
      }  />
      <EventsComponent />
    </div>
  );
}
