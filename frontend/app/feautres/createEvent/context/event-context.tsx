import { createContext, useContext } from "react";

interface EventContextType {
  title: string;
  setType: (value: string) => void;
  type: string;
  description: string;
  setDescription: (value: string) => void;
  date: Date | null;
  setDate: (value: Date | null) => void;
  location: string;
  setLocation: (value: string) => void;
  setTitle: (value: string) => void;
  //image
  image: File | null;
  setImage: (value: File | null) => void;
}

export const EventContext = createContext<EventContextType | undefined>(
  undefined
);

export const useEventContext = () => {
  const context = useContext(EventContext);
  if (!context) {
    throw new Error("useEventContext must be used within a EventProvider");
  }
  return context;
};
