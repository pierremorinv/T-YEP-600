import type { MetaFunction } from "@remix-run/node";
import "../sass/main.css"
import Home from "@material-symbols/svg-400/outlined/home.svg?react";

export const meta: MetaFunction = () => {
  return [
    { title: "New Remix App" },
    { name: "description", content: "Welcome to Remix!" },
  ];
};

export default function Index() {
  return <Home />;
}
