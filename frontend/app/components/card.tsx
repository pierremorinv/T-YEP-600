import { createContext, useContext, useState } from "react";
import Clock from "@material-symbols/svg-400/outlined/schedule.svg?react";
import LocationIcon from "@material-symbols/svg-400/outlined/location_on.svg?react";
import { useNavigate } from "react-router-dom";

//Card component
interface CardProps {
  children: React.ReactNode;
  role: string | undefined;
  id: number;
}

const Card: React.FC<CardProps> & {
  Image: React.FC<CardImageProps>;
  Content: React.FC<CardContentProps> & {
    Date: React.FC<CardDateProps>;
    Title: React.FC<CardTitleProps>;
    Time: React.FC<CardTimeProps>;
    Location: React.FC<CardLocationProps>;
  };
} = ({ children, role, id }) => {
  const navigate = useNavigate(); // Initialize useNavigate for redirection

  return (
    <div
      className="card"
      onClick={(e) => {
        if (role === "admin") {
          console.log("You are an admin");
          navigate("/create-ticket/" + id);
        } else {
          console.log("You are not an admin");
        }
      }}
    >
      {children}
    </div>
  );
};

//CardHeader component
interface CardDateProps {
  children: React.ReactNode;
}

const Date: React.FC<CardDateProps> = ({ children }) => {
  return <p className="card__date">{children}</p>;
};

//Title
interface CardTitleProps {
  children: React.ReactNode;
}

const Title: React.FC<CardTitleProps> = ({ children }) => {
  return <p className="card__title heading-tertiary">{children}</p>;
};

//Time
interface CardTimeProps {
  children: React.ReactNode;
}

const Time: React.FC<CardTimeProps> = ({ children }) => {
  return (
    <div className="card__time">
      <Clock className="card__icon" />
      <p className="card__time__text">{children}</p>
    </div>
  );
};

//Location
interface CardLocationProps {
  children: React.ReactNode;
}

const Location: React.FC<CardLocationProps> = ({ children }) => {
  return (
    <div className="card__location">
      <LocationIcon className="card__icon" />
      <p className="card__location__text">{children}</p>
    </div>
  );
};

//Image
interface CardImageProps {
  src: string;
  alt: string;
}

const Image: React.FC<CardImageProps> = ({ src, alt }) => {
  return <img src={src} alt={alt} className="card__image" />;
};

Card.Image = Image;

//card content all exluded image
interface CardContentProps {
  children: React.ReactNode;
}

const CardContent: React.FC<CardContentProps> & {
  Date: React.FC<CardDateProps>;
  Title: React.FC<CardTitleProps>;
  Time: React.FC<CardTimeProps>;
  Location: React.FC<CardLocationProps>;
} = ({ children }) => {
  return <div className="card__content">{children}</div>;
};

CardContent.Date = Date;
CardContent.Title = Title;
CardContent.Time = Time;
CardContent.Location = Location;

Card.Content = CardContent;

export { Card, CardContent };
