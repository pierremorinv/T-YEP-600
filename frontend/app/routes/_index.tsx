import type { MetaFunction } from "@remix-run/node";
import "../sass/main.css";
import NavigationBar from "../layouts/Navigation";
// import SignUp from "./signUp";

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
      <NavigationBar />
      {/* {<SignUp />} */}
    </>
  );
}
