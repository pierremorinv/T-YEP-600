import Check from "@material-symbols/svg-400/outlined/check.svg?react";
import ArrowDown from "@material-symbols/svg-400/outlined/keyboard_arrow_down-fill.svg?react";
import { SelectList } from "./SelectList";

export interface Time {
  hour: number;
  minute: number;
}

export interface TimePickerProps {
  time: Time;
  onTimeChange: (newTime: Time) => void;
}


const TimePicker: React.FC<TimePickerProps> = ({ time, onTimeChange }) => {
  const hours = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, "0"));
  const minutes = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, "0"));

  const handleHourChange = (newHour: string) => {
    const newTime = { ...time, hour: parseInt(newHour, 10) };
    console.log(newTime);
    onTimeChange(newTime);
  };

  const handleMinuteChange = (newMinute: string) => {
    const newTime = { ...time, minute: parseInt(newMinute, 10) };
    console.log(newTime);
    onTimeChange(newTime);
  };

  return (
    <div className="time-picker">
      <SelectList items={hours} listName="Hour" onSelect={handleHourChange} selectedValue={time.hour.toString().padStart(2, "0")} />
      :
      <SelectList items={minutes} listName="Minute" onSelect={handleMinuteChange} selectedValue={time.minute.toString().padStart(2, "0")} />
    </div>
  );
};

export default TimePicker;
