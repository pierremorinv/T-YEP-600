import { Link } from "react-router-dom";
import { Input } from "../components/Input";
import "../sass/main.css";

export default function Login() {
  return (
    <div className="form">
      <div className="form__background">
        <div className="navigation__desktop__logo-box">
          <h3 className="navigation__desktop__logo">DMA</h3>
        </div>
        <div className="form__background__text">
          <h1 className="title-xl title-xl--white">
            Discover tailored events. Sign up for personalized recommendations
            today!
          </h1>
        </div>
      </div>
      <form action="/sign-in" className="form__form" method="post">
        <h1 className="title-l title-l--with-border title-l--white text-align-start">
          Login
        </h1>

        <Input
          mode="email"
          label="Email Address"
          placeholder="Enter Your Email"
          goal="login"
          onValidationChange={(isValid) => console.log(isValid)}
        />
        <Input
          mode="text"
          label="Password"
          placeholder="Enter Your Password"
          goal="login"
          onValidationChange={(isValid) => console.log(isValid)}
        />
        <div className="form__form__link">
          <Link className="form__form_link__text" to="/signUp">
            Don’t have an account?
          </Link>
        </div>
        <div className="form__form__btn">
          <button className="btn" type="submit">
            Sign In
          </button>
        </div>
      </form>
    </div>
  );
}
