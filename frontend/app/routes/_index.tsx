import type { MetaFunction } from "@remix-run/node";
import "../sass/main.css";
import NavigationBar from "../layouts/Navigation";
import { SelectList } from "../components/SelectList";

export const meta: MetaFunction = () => {
  return [
    { title: "New Remix App" },
    { name: "description", content: "Welcome to Remix!" },
  ];
};

export default function Index() {
  return (
    <>
      <SelectList />

      <NavigationBar />
    </>
  );
}
