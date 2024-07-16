import CategoriesEvent from "./components/Categories";
import EventsComponent from "./components/Events";
import Header from "./components/Header";

export default function HomePageUser() {
  return (
    <div className="home">
      <Header />
      <CategoriesEvent />
      <EventsComponent />
    </div>
  );
}
