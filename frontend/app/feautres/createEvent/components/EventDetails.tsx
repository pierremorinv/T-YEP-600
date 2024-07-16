import ArrowaBack from "@material-symbols/svg-400/outlined/arrow_circle_left.svg?react";
import { useState } from "react";
import { Input } from "~/components/Input";
import { SelectList } from "~/components/SelectList";
import TimePicker, { Time } from "~/components/timePicker";

export const EventDetails = () => {
  const [selectedTime, setSelectedTime] = useState<Time>({
    hour: 0,
    minute: 0,
  });
  const handleTimeChange = (time: Time) => {
    setSelectedTime(time);
  };
  return (
    <>
      <div className="event-steps__header">
        {/* arrow back */}
        <ArrowaBack className="event-steps__header__icon" />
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
          />
        </div>
        <div className="event-details__select-type margin-top-large">
          <SelectList
            items={["Danse", "Sport"]}
            listName="Select a Framework"
            onSelect={(value) => console.log(value)}
            selectedValue="Danse"
          />
        </div>
        <div className="event-details__description margin-top-large">
          <h4 className="event-details__description__title text">
            Event Description
          </h4>
          <textarea
            id="event-description"
            className="event-details____description__area textarea"
          />
        </div>
        <div className="event-details__default-image margin-top-large">
          <h4 className="event-details__default-image__title title-m">
            Event Date
          </h4>
          <input
            type="date"
            id="event-date"
            className="event-details__default-image__input"
          />
        </div>
        <div className="event-details__default-image margin-top-large">
          <h4 className="event-details__default-image__title title-m">
            Event Time
          </h4>
          <TimePicker time={selectedTime} onTimeChange={handleTimeChange} />
        </div>
        <div className="event-details__default-image margin-top-large">
          <h4 className="event-details__default-image__title title-m">
            Event Location
          </h4>
          <input
            type="text"
            id="event-location"
            className="event-details__default-image__input"
          />
        </div>
        <button className="btn margin-top-large event-details__next-btn btn--fixed ">
          Next
        </button>
      </div>
    </>
  );
};
