import { Card } from "~/components/card";
import Event from "~/interfaces/event";

let Events: Event[] = [
  {
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzef6Dd2GgooXFlELc4i_KiEfAzCDz5E-OYQ&s",
    date: "2022-12-31",
    title: "Nouvel An 2023",
    time: "00:00",
    location: "Paris, France",
    description: "Célébrez le Nouvel An à Paris !",
    eventUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzef6Dd2GgooXFlELc4i_KiEfAzCDz5E-OYQ&s",
    tags: ["fête", "nouvel an", "Paris"],
    isOnline: false,
  },
  {
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzef6Dd2GgooXFlELc4i_KiEfAzCDz5E-OYQ&s",
    date: "2022-11-26",
    title: "Thanksgiving 2022",
    time: "18:00",
    location: "New York, USA",
    description: "Venez célébrer Thanksgiving avec nous !",
    eventUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzef6Dd2GgooXFlELc4i_KiEfAzCDz5E-OYQ&s",
    tags: ["fête", "Thanksgiving", "New York"],
    isOnline: false,
  },
  {
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzef6Dd2GgooXFlELc4i_KiEfAzCDz5E-OYQ&s",
    date: "2022-10-31",
    title: "Halloween 2022",
    time: "20:00",
    location: "En ligne",
    description: "Rejoignez notre fête d'Halloween en ligne !",
    eventUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzef6Dd2GgooXFlELc4i_KiEfAzCDz5E-OYQ&s",
    tags: ["fête", "Halloween", "en ligne"],
    isOnline: true,
  },
  {
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzef6Dd2GgooXFlELc4i_KiEfAzCDz5E-OYQ&s",
    date: "2022-10-31",
    title: "Halloween 2022",
    time: "20:00",
    location: "En ligne",
    description: "Rejoignez notre fête d'Halloween en ligne !",
    eventUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzef6Dd2GgooXFlELc4i_KiEfAzCDz5E-OYQ&s",
    tags: ["fête", "Halloween", "en ligne"],
    isOnline: true,
  },
  {
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzef6Dd2GgooXFlELc4i_KiEfAzCDz5E-OYQ&s",
    date: "2022-10-31",
    title: "Halloween 2022",
    time: "20:00",
    location: "En ligne",
    description: "Rejoignez notre fête d'Halloween en ligne !",
    eventUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzef6Dd2GgooXFlELc4i_KiEfAzCDz5E-OYQ&s",
    tags: ["fête", "Halloween", "en ligne"],
    isOnline: true,
  },
  {
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzef6Dd2GgooXFlELc4i_KiEfAzCDz5E-OYQ&s",
    date: "2022-10-31",
    title: "Halloween 2022",
    time: "20:00",
    location: "En ligne",
    description: "Rejoignez notre fête d'Halloween en ligne !",
    eventUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzef6Dd2GgooXFlELc4i_KiEfAzCDz5E-OYQ&s",
    tags: ["fête", "Halloween", "en ligne"],
    isOnline: true,
  },
  {
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzef6Dd2GgooXFlELc4i_KiEfAzCDz5E-OYQ&s",
    date: "2022-10-31",
    title: "Halloween 2022",
    time: "20:00",
    location: "En ligne",
    description: "Rejoignez notre fête d'Halloween en ligne !",
    eventUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzef6Dd2GgooXFlELc4i_KiEfAzCDz5E-OYQ&s",
    tags: ["fête", "Halloween", "en ligne"],
    isOnline: true,
  },
  {
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzef6Dd2GgooXFlELc4i_KiEfAzCDz5E-OYQ&s",
    date: "2022-10-31",
    title: "Halloween 2022",
    time: "20:00",
    location: "En ligne",
    description: "Rejoignez notre fête d'Halloween en ligne !",
    eventUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzef6Dd2GgooXFlELc4i_KiEfAzCDz5E-OYQ&s",
    tags: ["fête", "Halloween", "en ligne"],
    isOnline: true,
  },
];

export default function EventsComponent() {
  return (
    <section className="events margin-top-large">
      <h3 className="events__title title-l">Explore Events</h3>
      <div className="events__container margin-top-large">
        {Events.map((event) => (
          <Card key={event.title}>
            <Card.Image src={event.imageUrl} alt={event.title} />
            <Card.Content>
              <Card.Content.Date>{event.date}</Card.Content.Date>
              <Card.Content.Title>{event.title}</Card.Content.Title>
              <Card.Content.Time>{event.time}</Card.Content.Time>
              <Card.Content.Location>{event.location}</Card.Content.Location>
            </Card.Content>
          </Card>
        ))}
      </div>
    </section>
  );
}
