import ProtectedRoute from "~/components/ProtectedRoute";
import { EventDetails } from "~/feautres/createEvent/components/EventDetails";

export default function EventDetailsPage() {
  return (
    <ProtectedRoute>
      <EventDetails />
    </ProtectedRoute>
  );
}
