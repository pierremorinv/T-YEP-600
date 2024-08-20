import { Link } from "react-router-dom";
import { Input } from "../components/Input";

// Pas besoin d'importer SignUp ici, car nous allons utiliser un chemin pour la navigation

export default function Login() {
  return (
    <div className="form__mobile form__signUp">
      <h1>Sign In</h1>
      <form action="/sign-in" method="post">
        <Input
          mode="email"
          label="Email Address"
          placeholder="Enter Your Email"
        />
        <Input mode="text" label="Password" placeholder="Enter Your Password" />
        <div className="form__link">
          <Link className="form__link__text" to="/signUp">
            Dont have an account?
          </Link>
        </div>
        <div className="form__link__btn">
          <button className="btn" type="submit">
            Sign In
          </button>
        </div>
      </form>
    </div>
  );
}
