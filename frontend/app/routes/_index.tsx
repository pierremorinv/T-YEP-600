import type { MetaFunction } from "@remix-run/node";
import "../sass/main.css";
// import Home from "@material-symbols/svg-400/outlined/home.svg?react";
import NavigationBar from "~/layouts/Navigation";
// import { Card } from "~/components/card";
// import BDE from "~/assets/bde.jpg";
export const meta: MetaFunction = () => {
  return [
    { title: "New Remix App" },
    { name: "description", content: "Welcome to Remix!" },
  ];
};

export default function Index() {
  return <NavigationBar />;
}
