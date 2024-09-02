import ArrowBack from "@material-symbols/svg-400/outlined/arrow_circle_left.svg?react";
import { useEventContext } from "../context/event-context";
import ArrowaBack from "@material-symbols/svg-400/outlined/arrow_circle_left.svg?react";
import { Link } from "@remix-run/react";
import { useEffect, useState } from "react";
import CreateTicket from "~/components/CreateTicket";
import axios from "axios";

export const EventReview = () => {
  const eventDetails = useEventContext();

  const PublishEvent = async () => {
    const data = {
      name: eventDetails.title,
      description: eventDetails.description,
      pictureUrl: "https://picsum.photos/200/300",
      startDate: eventDetails.date?.toISOString(),
      endDate: eventDetails.date?.toISOString(),
      address: eventDetails.location,
      draft: false,
    };

    const response = await axios.post(
      "http://localhost:3000/events",

      data,
      {
        headers: { "Content-Type": "application/json" },
        //withCredentials: true,
      }
    );

    if (response.status === 200) {
      console.log("Event created successfully");
    } else {
      console.log("Event creation failed");
    }

    console.log(data);
    console.log(response);
  };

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
          3 OF 3 : Event Review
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

        <a
          className="btn margin-top-large event-review__publish-btn"
          onClick={(e) => {
            e.preventDefault();
            PublishEvent();
          }}
        >
          Publish
        </a>
      </div>
    </>
  );
};
