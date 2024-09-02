import { useState } from "react";
import { Input } from "../components/Input";
import axios from "axios";
import Ticket from "../interfaces/ticket";
import { Button } from "./button";

const CreateTicket = () => {
  const [name, setName] = useState("");
  const [isNameValid, setIsNameValid] = useState(false);
  const [nameError, setNameError] = useState("");

  const [currency, setCurrency] = useState("");
  const [isCurrencyValid, setIsCurrencyValid] = useState(false);
  const [currencyError, setCurrencyError] = useState("");

  const [price, setPrice] = useState("");
  const [isPriceValid, setIsPriceValid] = useState(false);
  const [priceError, setPriceError] = useState("");

  const [stock, setStock] = useState(1);
  const [isStockValid, setIsStockValid] = useState(true); // Assuming initial stock is valid
  const [stockError, setStockError] = useState("");

  const [eventId, setEventId] = useState(1);
  const [isEventIdValid, setIsEventIdValid] = useState(true); // Assuming initial eventId is valid
  const [eventIdError, setEventIdError] = useState("");

  const [globalError, setGlobalError] = useState("");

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
      if (axios.isAxiosError(error) && error.response) {
        console.error(
          "There was an error creating the ticket:",
          error.response.data
        );
        setGlobalError(
          `Error: ${error.response.data.message}\nRequest: ${JSON.stringify(
            error.config
          )}`
        );
      } else {
        console.error("There was an error creating the ticket:", error);
        setGlobalError(`Error: ${(error as Error).message}`);
      }
    }
  };

  const handleNameChange = (value: string) => {
    setName(value);
    if (value.trim() === "") {
      setIsNameValid(false);
      setNameError("Name is required.");
    } else {
      setIsNameValid(true);
      setNameError("");
    }
  };

  const handleCurrencyChange = (value: string) => {
    setCurrency(value);
    if (value.trim() === "") {
      setIsCurrencyValid(false);
      setCurrencyError("Currency is required.");
    } else {
      setIsCurrencyValid(true);
      setCurrencyError("");
    }
  };

  const handlePriceChange = (value: string) => {
    setPrice(value);
    if (value.trim() === "" || isNaN(Number(value))) {
      setIsPriceValid(false);
      setPriceError("Price must be a valid number.");
    } else {
      setIsPriceValid(true);
      setPriceError("");
    }
  };

  const handleStockChange = (value: string) => {
    const stockValue = Number(value);
    setStock(stockValue);
    if (isNaN(stockValue) || stockValue < 1) {
      setIsStockValid(false);
      setStockError("Stock must be a positive number.");
    } else {
      setIsStockValid(true);
      setStockError("");
    }
  };

  const handleEventIdChange = (value: string) => {
    const eventIdValue = Number(value);
    setEventId(eventIdValue);
    if (isNaN(eventIdValue) || eventIdValue < 1) {
      setIsEventIdValid(false);
      setEventIdError("Event ID must be a positive number.");
    } else {
      setIsEventIdValid(true);
      setEventIdError("");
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
            onInputChange={handleNameChange}
          />
          {nameError && <p className="error">{nameError}</p>}
          <Input
            mode="text"
            label="Currency"
            placeholder="Enter currency"
            value={currency}
            onValidationChange={setIsCurrencyValid}
            onInputChange={handleCurrencyChange}
          />
          {currencyError && <p className="error">{currencyError}</p>}
          <Input
            mode="text"
            label="Price"
            placeholder="Enter price"
            value={price}
            onValidationChange={setIsPriceValid}
            onInputChange={handlePriceChange}
          />
          {priceError && <p className="error">{priceError}</p>}
          <Input
            mode="number"
            label="Stock"
            placeholder="Enter stock"
            value={stock.toString()}
            onValidationChange={setIsStockValid}
            onInputChange={(value) => handleStockChange(value)}
          />
          {stockError && <p className="error">{stockError}</p>}
          <Input
            mode="number"
            label="Event ID"
            placeholder="Enter event ID"
            value={eventId.toString()}
            onValidationChange={setIsEventIdValid}
            onInputChange={(value) => handleEventIdChange(value)}
          />
          {eventIdError && <p className="error">{eventIdError}</p>}
          <div className="create-ticket__container__content__button">
            <Button text="Create Ticket" className="btn-primary" />
          </div>
          {globalError && <p className="error">{globalError}</p>}
        </form>
      </div>
    </div>
  );
};

export default CreateTicket;
