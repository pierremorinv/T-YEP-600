//home page
import NavigationBar from "../layouts/Navigation";
import ShoppingCart from "../features/shoppingCart";
import "../sass/main.css";
import HomePageUser from "~/feautres/HomePageUser";

export default function ticketBooking() {
  return (
    <div>
      <NavigationBar />
      <HomePageUser />
    </div>
  );
}
