import ArrowaBack from "@material-symbols/svg-400/outlined/arrow_circle_left.svg?react";
import { useState } from "react";
import DatePickerComponent from "~/components/Calendar";
import { Input } from "~/components/Input";
import { SelectList } from "~/components/SelectList";
import { useEventContext } from "../context/event-context";
import { Link } from "@remix-run/react";

export const EventDetails = () => {
  const {
    setType,
    setDate,
    setDescription,
    setLocation,
    date,
    setTitle,
    location,
    type,
    description,
    title,
  } = useEventContext(); // use the hook

  const handleSelectChange = (value: string) => {
    setType(value); // update the type in the context
  };

  const handleDateChange = (date: Date | null) => {
    setDate(date); // update the date in the context
  };

  const handleDescriptionChange = (
    event: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    setDescription(event.target.value); // update the description in the context
  };

  return (
    <>
      <div className="event-steps__header">
        {/* arrow back */}
        <Link to={"/image-choice"}>
          <ArrowaBack className="event-steps__header__icon" />
        </Link>
        <h3 className="event-steps__header__title title-m ">
          2 OF 4 : Event Details
        </h3>
      </div>
      <div className="event-details__body margin-top-large ">
        <div className="event-details__title-choice ">
          <Input
            mode="text"
            label="Event Title"
            placeholder="Event Title"
            goal="text"
            onValidationChange={(isValid) => console.log(isValid)}
            onInputChange={(value) => setTitle(value)}
            value={title}
          />
        </div>
        <div className="event-details__select-type margin-top-large">
          <SelectList
            name="type"
            items={["Danse", "Sport", "Musique", "Cinema"]}
            listName="Type de event"
            onSelect={handleSelectChange}
            selectedValue={type}
          />
        </div>
        <div className="event-details__description margin-top-large">
          <h4 className="event-details__description__title text">
            Event Description
          </h4>
          <textarea
            id="event-description"
            className="event-details____description__area textarea"
            placeholder="Event Description"
            value={description}
            onChange={handleDescriptionChange}
          />
        </div>
        <div className="event-details__default-image margin-top-large">
          <h4 className="event-details__default-image__title title-m">
            Event Date
          </h4>
          <DatePickerComponent
            selectedDate={date}
            onDateChange={handleDateChange}
            selectionMode="single" // or "range" for range selection
          />
        </div>

        <div className="event-details__default-image margin-top-large">
          <h4 className="event-details__default-image__title title-m">
            Event Location
          </h4>
          <Input
            mode="text"
            label="Event Location"
            placeholder="Event Location"
            goal="text"
            onValidationChange={(isValid) => console.log(isValid)}
            onInputChange={(value) => setLocation(value)}
            value={location}
          />
        </div>
        <Link
          to={"/create-event/review"}
          className="btn margin-top-large event-details__next-btn btn--fixed "
        >
          Next
        </Link>
      </div>
    </>
  );
};
