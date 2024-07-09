import { useState } from "react";
import { Input } from "../components/Input";
import { Link } from "react-router-dom";
import "../sass/main.css";

interface InputStatus {
  email: boolean | null;
  telephone: boolean | null;
  firstName: boolean | null;
  lastName: boolean | null;
  password: boolean | null;
}

export default function SignUp() {
  const [inputStatus, setInputStatus] = useState<InputStatus>({
    email: null,
    telephone: null,
    firstName: null,
    lastName: null,
    password: null,
  });

  const validateInputs = (event: { preventDefault: () => void }) => {
    event.preventDefault();

    // Simulate validation
    const newStatus = {
      email: inputStatus.email,
      telephone: inputStatus.telephone,
      firstName: inputStatus.firstName,
      lastName: inputStatus.lastName,
      password: inputStatus.password,
    };

    setInputStatus(newStatus);

    const allValid = Object.values(newStatus).every(
      (status) => status === true
    );

    if (allValid) {
      console.log("All inputs are valid. Form can be submitted.");
      // Submit the form or handle the successful validation.
    } else {
      console.log("Some inputs are invalid. Please correct the errors.");
    }
  };

  const handleValidationChange = (
    field: keyof InputStatus,
    isValid: boolean
  ) => {
    setInputStatus((prevState) => ({
      ...prevState,
      [field]: isValid,
    }));
  };

  return (
    <div className="form">
      <div className="form__background">
        <div className="navigation__desktop__logo-box">
          <h3 className="navigation__desktop__logo">DMA</h3>
        </div>
        <div className="form__background__text">
          <h1 className="big-title">
            Discover tailored events. Sign up for personalized recommendations
            today!
          </h1>
        </div>
      </div>

      <form
        action="/sign-up"
        method="post"
        onSubmit={validateInputs}
        className="form__form"
      >
        <h1 className="mid-title mid-title--with-border text-align-start">
          Create Account
        </h1>
        <Input
          mode="email"
          label="Email Address"
          placeholder="Enter Your Email"
          goal="signup"
          onValidationChange={(isValid) =>
            handleValidationChange("email", isValid)
          }
        />
        <Input
          mode="telephone"
          label="Telephone"
          placeholder="Enter Your Telephone"
          goal="signup"
          onValidationChange={(isValid) =>
            handleValidationChange("telephone", isValid)
          }
        />
        <Input
          mode="text"
          label="First Name"
          placeholder="Enter Your First Name"
          goal="signup"
          onValidationChange={(isValid) =>
            handleValidationChange("firstName", isValid)
          }
        />
        <Input
          mode="text"
          label="Last Name"
          placeholder="Enter Your Last Name"
          goal="signup"
          onValidationChange={(isValid) =>
            handleValidationChange("lastName", isValid)
          }
        />
        <Input
          mode="password"
          label="Password"
          placeholder="Enter Your Password"
          goal="signup"
          onValidationChange={(isValid) =>
            handleValidationChange("password", isValid)
          }
        />
        <div className="form__form__link">
          <Link className="form__form_link__text" to="/Login">
            Already have an account?
          </Link>
        </div>
        <div className="form__form__btn">
          <button className="btn" type="submit">
            Sign Up
          </button>
        </div>
      </form>
    </div>
  );
}
