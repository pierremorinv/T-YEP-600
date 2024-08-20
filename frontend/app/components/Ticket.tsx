import { Button } from "./button";
import Add from "@material-symbols/svg-400/outlined/add.svg?react";
import CheckIndeterminateSmall from "@material-symbols/svg-400/outlined/check_indeterminate_small.svg?react";

interface TicketProps {
  name: string;
  price: number;
  quantity: number;
  increment: () => void;
  decrement: () => void;
}

const Ticket = ({
  name,
  price,
  quantity,
  increment,
  decrement,
}: TicketProps) => {
  return (
    <div className="ticket">
      <div className="ticket__content">
        <h3>{name}</h3>
        <p>{price} €</p>
      </div>
      <div className="ticket__quantity">
        <Button
          Icon={CheckIndeterminateSmall}
          onClick={decrement}
          className="__rounded"
        />
        <span className="ticket__quantity__content">{quantity}</span>
        <Button Icon={Add} onClick={increment} className="__rounded" />
      </div>
    </div>
  );
};

export default Ticket;
