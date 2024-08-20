import { useState, ReactNode } from "react";
import { EventContext } from "../context/event-context";

interface EventProviderProps {
  children: ReactNode;
}

export const EventProvider = ({ children }: EventProviderProps) => {
  const [title, setTitle] = useState("");
  const [type, setType] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState<Date | null>(null);
  const [location, setLocation] = useState("");
  //image
  const [image, setImage] = useState<File | null>(null);



  return (
    <EventContext.Provider
      value={{
        title,
        setType,
        type,
        description,
        setDescription,
        date,
        setDate,
        location,
        setLocation,
        setTitle,
        image,
        setImage,
      }}
    >
      {children}
    </EventContext.Provider>
  );
};
