import { useState } from "react";
import { Button } from "../components/button";
import Ticket from "../components/Ticket";

type Quantities = {
  [key: number]: number;
};
export default function ShoppingCart() {
  const tickets = [
    { name: "The best event ever", price: 16.66, id: 1 },
    { name: "The new event", price: 16.66, id: 2 },
  ];

  // Initialisation des quantités par id de ticket
  const [quantities, setQuantities] = useState<Quantities>({ 1: 1, 2: 1 });

  const incrementQuantity = (id: number) =>
    setQuantities((prev) => ({ ...prev, [id]: prev[id] + 1 }));

  const decrementQuantity = (id: number) =>
    setQuantities((prev) => ({
      ...prev,
      [id]: prev[id] > 1 ? prev[id] - 1 : 1,
    }));

  // Calcul du prix total
  const totalPrice = tickets
    .reduce((total, ticket) => {
      return total + ticket.price * quantities[ticket.id];
    }, 0)
    .toFixed(2);

  return (
    <div className="container">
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
            {tickets.map((ticket) => (
              <Ticket
                key={ticket.id}
                name={ticket.name}
                price={ticket.price}
                quantity={quantities[ticket.id]}
                increment={() => incrementQuantity(ticket.id)}
                decrement={() => decrementQuantity(ticket.id)}
              />
            ))}
          </div>
          <div className="shopping-cart__confirmation">
            <div className="shopping-cart__confirmation__content">
              <div className="shopping-cart__confirmation__content__price">
                <p>Total Price: {totalPrice}€</p>
              </div>
            </div>
            <div className="shopping-cart__confirmation__content__btn">
              <Button text={"Proceed"} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
