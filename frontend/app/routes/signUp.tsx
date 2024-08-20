import { useState } from "react";
import { Input } from "../components/Input";
import { Link } from "react-router-dom";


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
    <div className="form__desktop form__signUp">
      <h1>Sign Up</h1>
      <form action="/sign-up" method="post" onSubmit={validateInputs}>
        <Input
          mode="email"
          label="Email Address"
          placeholder="Enter Your Email"
          value={inputStatus.email}
          onValidationChange={(isValid) =>
            handleValidationChange("email", isValid)
          }
        />
        <Input
          mode="telephone"
          label="Telephone"
          placeholder="Enter Your Telephone"
          value={inputStatus.telephone}
          onValidationChange={(isValid) =>
            handleValidationChange("telephone", isValid)
          }
        />
        <Input
          mode="text"
          label="First Name"
          placeholder="Enter Your First Name"
          value={inputStatus.firstName}
          onValidationChange={(isValid) =>
            handleValidationChange("firstName", isValid)
          }
        />
        <Input
          mode="text"
          label="Last Name"
          placeholder="Enter Your Last Name"
          value={inputStatus.lastName}
          onValidationChange={(isValid) =>
            handleValidationChange("lastName", isValid)
          }
        />
        <Input
          mode="password"
          label="Password"
          placeholder="Enter Your Password"
          value={inputStatus.password}
          onValidationChange={(isValid) =>
            handleValidationChange("password", isValid)
          }
        />
        <div className="form__link">
          <Link className="form__link__text" to="/Login">
            Already have an account?
          </Link>
        </div>
        <div className="form__link__btn">
          <button className="btn" type="submit">
            Sign Up
          </button>
        </div>
      </form>
    </div>
  );
}
