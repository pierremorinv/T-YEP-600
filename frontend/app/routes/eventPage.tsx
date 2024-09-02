import CreateTicket from "../components/CreateTicket";
import Description from "../features/description";
import "../sass/main.css";

export default function eventPage() {
  return (
    <div>
      <Description />
      <CreateTicket />
    </div>
  );
}
