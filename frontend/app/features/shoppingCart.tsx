import { useState } from "react";
import { Button } from "../components/button";
import Ticket from "../components/Ticket";

export default function ShoppingCart() {
  const ticketTest = {
    name: "The best event ever",
    price: 16.66,
  };

  const [quantity, setQuantity] = useState(1);

  const incrementQuantity = () => setQuantity((prev) => prev + 1);
  const decrementQuantity = () =>
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const totalPrice = (ticketTest.price * quantity).toFixed(2);

  return (
    <div className="shopping-cart">
      <div className="shopping-cart__section">
        <div className="shopping-cart__section__title">
          <h3>Select Tickets</h3>
        </div>
        <div className="shopping-cart__section__description">
          <p>Ticket Types</p>
          <span>Quantity</span>
        </div>
        <div className="shopping-cart__section__content">
          <Ticket
            name={ticketTest.name}
            price={ticketTest.price}
            quantity={quantity}
            increment={incrementQuantity}
            decrement={decrementQuantity}
          />
        </div>
      </div>
      <div className="shopping-cart__confirmation">
        <div className="shopping-cart__confirmation__content">
          <div>
            <p>Total Quantity: {quantity}</p>
            <p>Total Price: {totalPrice}€</p>
          </div>
        </div>
        <div>
          <Button text={"Proceed"} />
        </div>
      </div>
    </div>
  );
}
