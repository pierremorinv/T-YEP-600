import NavigationBar from "../layouts/Navigation";
import "../sass/main.css";
import ArrowBack from "../components/arrowBack";
import { Link } from "react-router-dom";
import { Button } from "../components/button";
import CalendarMonth from "@material-symbols/svg-400/outlined/calendar_month.svg?react";
import Schedule from "@material-symbols/svg-400/outlined/schedule.svg?react";
import LocationOn from "@material-symbols/svg-400/outlined/location_on.svg?react";
// import ConfirmationNumber from "@material-symbols/svg-400/outlined/confirmation_number.svg?react";

export default function description() {
  interface Event {
    title: string;
    date: string;
    duration: string;
    location: string;
    image: string;
    founder?: string;
    description?: string;
  }
  const event: Event = {
    title: "My first Event",
    date: "Wednesday, 6 Dec 2024",
    duration: "From : 2pm to : 02 am",
    location: "Base sous marine, 33000 Bordeaux",
    image: "../../public/bde.jpg",
    founder: "Dider Deschamps",
    description:
      "Lorem ipsum dolor sit amet,consectetur adipiscing elit. nec ultricies odio purus sed ex.",
  };

  const btnText = "Buy Ticket";

  return (
    <div className="event">
      <NavigationBar />
      <header className="event__header">
        <h1>
          <div className="event__header__content">
            <Link to="/">
              <ArrowBack />
            </Link>
            <span className="event__header__title">Overview</span>
          </div>
        </h1>
      </header>

      <section className="event__section">
        <div className="event__section__container">
          <img
            className="event__section__container__image"
            src={event.image}
            alt="description"
          />
        </div>
        <div className="event__section__container__content">
          <div className="event__section__container__content__title">
            <h2> {event.title}</h2>
          </div>

          <div className="event__section__container__content__date">
            <h3>Date and Time</h3>
            <p>
              <CalendarMonth className="icon" />
              {event.date}
            </p>
          </div>
          <div className="event__section__container__content__duration">
            <p>
              <Schedule className="icon" />
              {event.duration}
            </p>
          </div>
          <div className="event__section__container__content__duration">
            <p>
              <Schedule className="icon" />
              <a href="/event"> + Add To Calendar</a>
            </p>
          </div>
          <div className="event__section__container__content__location">
            <h3>Location</h3>
            <p>
              <LocationOn className="icon" />
              {event.location}
            </p>
          </div>
          <div className="event__section__container__content__founder">
            <h3>Hosted By</h3>
            <p>{event.founder}</p>
          </div>
          <div className="event__section__container__content__description">
            <h3>Event description</h3>
            <p>{event.description}</p>
          </div>
        </div>
        <div className="event__section__container__content">
          <div className="event__section__container__content__div__button">
            <a href="/ticketBooking">
              <Button
                className={"__small"}
                text={btnText}
                // Icon={ConfirmationNumber}
              />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
