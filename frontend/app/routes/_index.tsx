import type { MetaFunction } from "@remix-run/node";
import "../sass/main.css";
import NavigationBar from "../layouts/Navigation";

import { Input } from "../components/Input";

// import { SelectList } from "../components/SelectList";
export const meta: MetaFunction = () => {
  return [
    { title: "New Remix App" },
    { name: "description", content: "Welcome to Remix!" },
  ];
};
// Component Select List
// const items = ["React", "Vue", "Angular", "Svelte", "Ember"];
// const listName = "Select Something";

//
export default function Index() {
  return (
    <>
      {/* <SelectList items={items} listName={listName} /> */}
      <Input
        mode="email"
        label="Email Address"
        placeholder="Enter Your Email"
      />
      <Input mode="telephone" label="Telephone" placeholder="Enter Your tel" />
      <Input
        mode="text"
        label="FirstName"
        placeholder="Enter Your First Name"
      />
      <Input mode="text" label="LastName" placeholder="Enter Your Last Name" />
      <NavigationBar />
    </>
  );
}
