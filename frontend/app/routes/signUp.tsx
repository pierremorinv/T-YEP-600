import { useState, FormEvent } from "react";
import { Input } from "../components/Input";
import { Link } from "react-router-dom";
import "../sass/main.css";
import axios from "axios";

// Define types for input statuses
interface InputStatus {
  login: boolean | null;
  email: boolean | null;
  telephone: boolean | null;
  firstName: boolean | null;
  lastName: boolean | null;
  password: boolean | null;
}

// Define types for form data
interface FormData {
  login: string;
  email: string;
  telephone: string;
  firstName: string;
  lastName: string;
  password: string;
}

export default function SignUp() {
  const [inputStatus, setInputStatus] = useState<InputStatus>({
    login: null,
    email: null,
    telephone: null,
    firstName: null,
    lastName: null,
    password: null,
  });

  const [formData, setFormData] = useState<FormData>({
    login: "",
    email: "",
    telephone: "",
    firstName: "",
    lastName: "",
    password: "",
  });

  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Validation handler
  const validateInputs = async (event: FormEvent) => {
    event.preventDefault();

    if (submitting) return; // Prevent multiple submissions
    setSubmitting(true);

    let newErrors: Partial<FormData> = {};

    // Validate each field
    if (!formData.login) newErrors.login = "Login is required";
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.telephone) newErrors.telephone = "Telephone number is required";
    if (!formData.firstName) newErrors.firstName = "First name is required";
    if (!formData.lastName) newErrors.lastName = "Last name is required";
    if (!formData.password) newErrors.password = "Password is required";

    setErrors(newErrors);

    const allValid = Object.keys(newErrors).length === 0;

    if (allValid) {
      const data = {
        login: formData.login,
        email: formData.email,
        fullName: `${formData.firstName} ${formData.lastName}`,
        phone: formData.telephone,
        password: formData.password,
      };

      try {
        const response = await fetch("http://localhost:3000/users/register", {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });
        console.log('response', response);
      
        if (response.ok) {
          console.log("Registration successful!");
          // Redirect to login or home page
        } else if (response.status === 409) {
          console.log("User already exists.");
          setGeneralError("User already exists. Please use different credentials.");
        } else {
          setGeneralError("Registration failed. Please try again.");
        }
      } catch (error) {
        setGeneralError("User already exists. Please use different credentials.");

      }
    }

    setSubmitting(false); // Allow submission again
  };

  // Handle validation changes
  const handleValidationChange = (field: keyof InputStatus, isValid: boolean) => {
    setInputStatus((prevState) => ({
      ...prevState,
      [field]: isValid,
    }));
  };

  // Handle input changes
  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prevState) => ({
      ...prevState,
      [field]: value,
    }));
  };

  return (
    <div className="form">
      <div className="form__background">
        <div className="navigation__desktop__logo-box">
          <h3 className="navigation__desktop__logo">DMA</h3>
        </div>
        <div className="form__background__text">
          <h1 className="title-xl title">
            Discover tailored events. Sign up for personalized recommendations today!
          </h1>
        </div>
      </div>

      <form onSubmit={validateInputs} className="form__form">
        <h1 className="title-m text-align-start title-form">Create Account</h1>

        {generalError && <p className="error">{generalError}</p>}

        <Input
          mode="text"
          label="Login"
          placeholder="Enter Your Login"
          goal="signup"
          onValidationChange={(isValid) => handleValidationChange("login", isValid)}
          onInputChange={(value) => handleInputChange("login", value)}
        />
        {errors.login && <p className="error">{errors.login}</p>}

        <Input
          mode="email"
          label="Email Address"
          placeholder="Enter Your Email"
          goal="signup"
          onValidationChange={(isValid) => handleValidationChange("email", isValid)}
          onInputChange={(value) => handleInputChange("email", value)}
        />
        {errors.email && <p className="error">{errors.email}</p>}

        <Input
          mode="telephone"
          label="Telephone"
          placeholder="Enter Your Telephone"
          goal="signup"
          onValidationChange={(isValid) => handleValidationChange("telephone", isValid)}
          onInputChange={(value) => handleInputChange("telephone", value)}
        />
        {errors.telephone && <p className="error">{errors.telephone}</p>}

        <Input
          mode="text"
          label="First Name"
          placeholder="Enter Your First Name"
          goal="signup"
          onValidationChange={(isValid) => handleValidationChange("firstName", isValid)}
          onInputChange={(value) => handleInputChange("firstName", value)}
        />
        {errors.firstName && <p className="error">{errors.firstName}</p>}

        <Input
          mode="text"
          label="Last Name"
          placeholder="Enter Your Last Name"
          goal="signup"
          onValidationChange={(isValid) => handleValidationChange("lastName", isValid)}
          onInputChange={(value) => handleInputChange("lastName", value)}
        />
        {errors.lastName && <p className="error">{errors.lastName}</p>}

        <Input
          mode="password"
          label="Password"
          placeholder="Enter Your Password"
          goal="signup"
          onValidationChange={(isValid) => handleValidationChange("password", isValid)}
          onInputChange={(value) => handleInputChange("password", value)}
        />
        {errors.password && <p className="error">{errors.password}</p>}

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
