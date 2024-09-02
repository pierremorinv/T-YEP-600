import { useState } from "react";
import { Input } from "../components/Input";
import axios from "axios";
import Ticket from "../interfaces/ticket";
import { Button } from "../components/Button";

const CreateTicket = () => {
  const [name, setName] = useState("");
  const [isNameValid, setIsNameValid] = useState(false);
  const [currency, setCurrency] = useState("");
  const [isCurrencyValid, setIsCurrencyValid] = useState(false);
  const [price, setPrice] = useState("");
  const [isPriceValid, setIsPriceValid] = useState(false);
  const [stock, setStock] = useState(1);
  const [isStockValid, setIsStockValid] = useState(true); // Assuming initial stock is valid
  const [eventId, setEventId] = useState(1);
  const [isEventIdValid, setIsEventIdValid] = useState(true); // Assuming initial eventId is valid

  const handleSubmit = async (event: { preventDefault: () => void }) => {
    event.preventDefault();

    console.log("Form submitted");
    console.log("Name:", name);
    console.log("Currency:", currency);
    console.log("Price:", price);
    console.log("Stock:", stock);
    console.log("Event ID:", eventId);

    if (
      !isNameValid ||
      !isCurrencyValid ||
      !isPriceValid ||
      !isStockValid ||
      !isEventIdValid
    ) {
      alert("Please fill out all fields correctly.");
      return;
    }

    const ticket: Ticket = {
      name,
      currency: currency || "",
      price,
      stock: Number(stock),
      eventId: Number(eventId),
    };

    console.log("Ticket object:", ticket);

    try {
      const response = await axios.post(
        "http://localhost:3000/ticket-options",
        ticket,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      console.log("Response data:", response.data);
    } catch (error) {
      console.error("There was an error creating the ticket:", error);
    }
  };

  return (
    <div className="create-ticket__container">
      <div className="create-ticket__container__content">
        <h1 className="create-ticket__container__content__title">
          Create Ticket
        </h1>
        <form onSubmit={handleSubmit}>
          <Input
            mode="text"
            label="Name"
            placeholder="Enter ticket name"
            value={name}
            onValidationChange={setIsNameValid}
            onInputChange={setName}
          />
          <Input
            mode="text"
            label="Currency"
            placeholder="Enter currency"
            value={currency}
            onValidationChange={setIsCurrencyValid}
            onInputChange={setCurrency}
          />
          <Input
            mode="text"
            label="Price"
            placeholder="Enter price"
            value={price}
            onValidationChange={setIsPriceValid}
            onInputChange={setPrice}
          />
          <Input
            mode="number"
            label="Stock"
            placeholder="Enter stock"
            value={stock.toString()}
            onValidationChange={setIsStockValid}
            onInputChange={(value) => setStock(Number(value))}
          />
          <Input
            mode="number"
            label="Event ID"
            placeholder="Enter event ID"
            value={eventId.toString()}
            onValidationChange={setIsEventIdValid}
            onInputChange={(value) => setEventId(Number(value))}
          />
          <div className="create-ticket__container__content__button">
            <Button text="Create Ticket" className="btn-primary" />
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTicket;
