import Home from "@material-symbols/svg-400/outlined/home.svg?react";
import Event from "@material-symbols/svg-400/outlined/event.svg?react";
import Add from "@material-symbols/svg-400/outlined/add.svg?react";
import Forum from "@material-symbols/svg-400/outlined/forum.svg?react";
import Profile from "@material-symbols/svg-400/outlined/account_circle.svg?react";
import Ticket from "@material-symbols/svg-400/outlined/local_activity.svg?react";
import Star from "@material-symbols/svg-400/outlined/star.svg?react";


import { useState } from "react";
import { Link } from "@remix-run/react";

const NavigationBar = () => {
  const [active, setActive] = useState(0);

  const handleSetActive = (index : number) => {
    setActive(index);
  };

  return (
    <section className="navigation">
      {/* Mobile navigation ------------------------------------- */}
      <div className="navigation__mobile">
        <nav className="navigation__mobile__nav">
          <ul className="navigation__mobile__list">
            <li className="navigation__mobile__item">
              <Link
                to="/homePage"
                className={`navigation__mobile__link ${
                  active === 0 ? "navigation__mobile__icon--active" : ""
                }`}
                onClick={() => handleSetActive(0)}
              >
                <Home className="navigation__mobile__icon" />
                <span className="navigation__mobile__text">Home</span>
              </Link>
            </li>
            <li className="navigation__mobile__item">
              <a
                href="/about"
                className={`navigation__mobile__link ${
                  active === 1 ? "navigation__mobile__icon--active" : ""
                }`}
                onClick={() => handleSetActive(1)}
              >
                <Event className="navigation__mobile__icon" />
                <span className="navigation__mobile__text">About</span>
              </a>
            </li>
            <li className="navigation__mobile__item">
              <a
                href="/contact"
                className={`navigation__mobile__link ${
                  active === 2 ? "navigation__mobile__icon--active" : ""
                }`}
                onClick={() => handleSetActive(2)}
              >
                <Add className="navigation__mobile__icon" />
                <span className="navigation__mobile__text">Contact</span>
              </a>
            </li>
            <li className="navigation__mobile__item">
              <a
                href="/forum"
                className={`navigation__mobile__link ${
                  active === 3 ? "navigation__mobile__icon--active" : ""
                }`}
                onClick={() => handleSetActive(3)}
              >
                <Forum className="navigation__mobile__icon" />
                <span className="navigation__mobile__text">Forum</span>
              </a>
            </li>
            <li className="navigation__mobile__item">
              <a
                href="/profile"
                className={`navigation__mobile__link ${
                  active === 4 ? "navigation__mobile__icon--active" : ""
                }`}
                onClick={() => handleSetActive(4)}
              >
                <Profile className="navigation__mobile__icon" />
                <span className="navigation__mobile__text">Profile</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>

      {/* Desktop navigation ------------------------------------- */}
      <div className="navigation__desktop">
        <div className="navigation__desktop__logo-box">
          <h3 className="navigation__desktop__logo">DMA</h3>
        </div>

        <nav className="navigation__desktop__nav">
          <ul className="navigation__desktop__list">
            <li className="navigation__desktop__item">
              <Link
                to="/homePage"
                className={`navigation__desktop__link ${
                  active === 0 ? "navigation__desktop__link--active" : ""
                }`}
                onClick={() => handleSetActive(0)}
              >
                <span className="navigation__desktop__text">Home</span>
              </Link>
            </li>
            <li className="navigation__desktop__item">
              <a
                href="/events"
                className={`navigation__desktop__link ${
                  active === 1 ? "navigation__desktop__link--active" : ""
                }`}
                onClick={() => handleSetActive(1)}
              >
                <span className="navigation__desktop__text">Events</span>
              </a>
            </li>
            <li className="navigation__desktop__item">
              <a
                href="/about"
                className={`navigation__desktop__link ${
                  active === 2 ? "navigation__desktop__link--active" : ""
                }`}
                onClick={() => handleSetActive(2)}
              >
                <span className="navigation__desktop__text">About</span>
              </a>
            </li>
            <li className="navigation__desktop__item">
              <a
                href="/contact"
                className={`navigation__desktop__link ${
                  active === 3 ? "navigation__desktop__link--active" : ""
                }`}
                onClick={() => handleSetActive(3)}
              >
                <span className="navigation__desktop__text">Contact</span>
              </a>
            </li>
          </ul>
        </nav>

        {active === 0 ? (
          <div className="navigation__desktop__user">
            <a href="/login" className="navigation__desktop__link">
              <span className="navigation__desktop__text">Login</span>
            </a>
            <a
              href="/signUp"
              className="navigation__desktop__btn btn btn--yellow"
            >
              <span className="navigation__desktop__text">Register</span>
            </a>
          </div>
        ) : (
          <div className="navigation__desktop__user">
            <a href="/tickets" className="navigation__desktop__link">
              <Ticket className="navigation__desktop__icon" />
              <p className="navigation__desktop__text">Tickets</p>
            </a>
            <a href="/interested" className="navigation__desktop__link">
              <Star className="navigation__desktop__icon" />
              <p className="navigation__desktop__text">Interested</p>
            </a>
            <a href="/profile" className="navigation__desktop__link">
              <Profile className="navigation__desktop__icon" />
              <p className="navigation__desktop__text">Profile</p>
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

export default NavigationBar;
