import NavigationBar from "../layouts/Navigation";
import ShoppingCart from "../features/shoppingCart";
import "../sass/main.css";

export default function ticketBooking() {
  return (
    <div>
      <NavigationBar />
      <ShoppingCart />
    </div>
  );
}
