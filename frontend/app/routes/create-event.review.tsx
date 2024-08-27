import ProtectedRoute from "~/components/ProtectedRoute";
import { EventReview } from "~/feautres/createEvent/components/Review";

export default function ReviewPage() {
  return (
    <ProtectedRoute>
      <EventReview />
    </ProtectedRoute>
  );
}
