import ArrowBack from "@material-symbols/svg-400/outlined/arrow_circle_left.svg?react";
import { useEventContext } from "../context/event-context";
import ArrowaBack from "@material-symbols/svg-400/outlined/arrow_circle_left.svg?react";
import { Link } from "@remix-run/react";
import { useEffect } from "react";

export const EventReview = () => {
  const eventDetails = useEventContext();

  useEffect(() => {
    console.log(eventDetails);
  }, [eventDetails]);

  return (
    <>
      <div className="event-steps__header">
        {/* arrow back */}
        <Link to={"/create-event/event-details"}>
          <ArrowaBack className="event-steps__header__icon" />
        </Link>
        <h3 className="event-steps__header__title title-m ">
          2 OF 4 : Event Review
        </h3>
      </div>
      <div className="event-review__body margin-top-large">
        <div className="event-review__section">
          <h4 className="event-review__section__title">Event Title</h4>
          <p>{eventDetails.title}</p>
        </div>
        <div className="event-review__section margin-top-large">
          <h4 className="event-review__section__title">Event Type</h4>
          <p>{eventDetails.type}</p>
        </div>
        <div className="event-review__section margin-top-large">
          <h4 className="event-review__section__title">Event Description</h4>
          <p>{eventDetails.description}</p>
        </div>
        <div className="event-review__section margin-top-large">
          <h4 className="event-review__section__title">Event Date</h4>
          <p>{eventDetails.date?.toLocaleDateString()}</p>
        </div>
        <div className="event-review__section margin-top-large">
          <h4 className="event-review__section__title">Event Location</h4>
          <p>{eventDetails.location}</p>
        </div>
        <button className="btn margin-top-large event-review__publish-btn">
          Publish
        </button>
      </div>
    </>
  );
};
