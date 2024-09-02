import axios from "axios";
import { useEffect, useState } from "react";
import { Card } from "~/components/card";
import { useAuth } from "~/context/AuthContext";
import Event from "~/interfaces/event";

export default function EventsComponent() {
  const [events, setEvents] = useState<any[]>([]);


  const {user} = useAuth();

  console.log(typeof events);

  //axios
  useEffect(() => {
    axios.get("http://localhost:3000/events").then((res) => {
      console.log(res);
      setEvents(res.data.events);
    });
  }, []);

  return (
    <section className="events margin-top-large">
      <h3 className="events__title title-l">Explore Events</h3>
      <div className="events__container margin-top-large">
        {events.map((event) => (
          <Card key={event.name} role={user?.role} id = {event.id} >
            <Card.Image src={event.pictureUrl} alt={event.name} />
            <Card.Content>
              <Card.Content.Date>{event.startDate}</Card.Content.Date>
              <Card.Content.Title>{event.name}</Card.Content.Title>
              <Card.Content.Time>{event.startDate}</Card.Content.Time>
              <Card.Content.Location>{event.address}</Card.Content.Location>
            </Card.Content>
          </Card>
        ))}
      </div>
    </section>
  );
}
