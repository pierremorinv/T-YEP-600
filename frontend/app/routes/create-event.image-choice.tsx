import ProtectedRoute from "~/components/ProtectedRoute";
import ImageChoiceComponent from "~/feautres/createEvent/components/ImageChoiceComponent";

export default function ImageChoice() {
  return (
    <ProtectedRoute>
      <ImageChoiceComponent />
    </ProtectedRoute>
  );
}
