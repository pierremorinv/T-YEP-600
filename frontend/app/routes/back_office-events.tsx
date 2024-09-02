//home page
import NavigationBar from "../layouts/Navigation";
import ShoppingCart from "../features/shoppingCart";
import "../sass/main.css";
import HomePageUser from "~/feautres/HomePageUser";
import ProtectedRoute from "~/components/ProtectedRoute";
import EventsComponent from "~/feautres/HomePageUser/components/Events";

export default function ticketBooking() {
  return (
    <ProtectedRoute>
      <NavigationBar />
      <EventsComponent />
    </ProtectedRoute>
  );
}
