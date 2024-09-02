import { useParams } from "react-router-dom";
import CreateTicket from "~/components/CreateTicket";

export default function CreateTicketId() {
  //get id from url
  const { id } = useParams();

  console.log("CreateTicketId: ", id);

  return (
    <>
      <CreateTicket id={id} />
    </>
  );
}
