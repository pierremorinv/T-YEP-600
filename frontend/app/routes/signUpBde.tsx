import { useState, FormEvent } from "react";
import { Input } from "../components/Input";
import { Link } from "react-router-dom";
import "../sass/main.css";
import axios from "axios";

// Define types for input statuses
interface InputStatus {
  login: boolean | null;
  email: boolean | null;
  password: boolean | null;
  schoolName: boolean | null;
  domain: boolean | null;
}

// Define types for form data
interface FormData {
  login: string;
  email: string;
  password: string;
  schoolName: string;
  domain: string;
}

export default function SignUpBde() {
  const [inputStatus, setInputStatus] = useState<InputStatus>({
    login: null,
    email: null,
    password: null,
    schoolName: null,
    domain: null,
  });

  const [formData, setFormData] = useState<FormData>({
    login: "",
    email: "",
    password: "",
    schoolName: "",
    domain: "",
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
    if (!formData.password) newErrors.password = "Password is required";
    if (!formData.schoolName) newErrors.schoolName = "School name is required";
    if (!formData.domain) newErrors.domain = "Domain is required";

    setErrors(newErrors);

    const allValid = Object.keys(newErrors).length === 0;

    if (allValid) {
      const data = {
        studentOffice: {
          schoolName: formData.schoolName,
          domain: formData.domain,
        },
        user: {
          login: formData.login,
          email: formData.email,
          password: formData.password,
        },
      };

      try {
        const response = await axios.post(
          "http://localhost:3000/student-offices",
          data,
          {
            headers: { "Content-Type": "application/json" },
            withCredentials: true,
          }
        );

        if (response.status === 200) {
          console.log("Registration successful!");
          // Redirect to login or home page
        } else if (response.status === 409) {
          setGeneralError(
            "User already exists. Please use different credentials."
          );
        } else {
          setGeneralError("Registration failed. Please try again.");
        }
      } catch (error) {
        setGeneralError("Registration failed. Please try again.");
      }
    }

    setSubmitting(false); // Allow submission again
  };

  // Handle validation changes
  const handleValidationChange = (
    field: keyof InputStatus,
    isValid: boolean
  ) => {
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
            Discover tailored events. Sign up for personalized recommendations
            today!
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
          onValidationChange={(isValid) =>
            handleValidationChange("login", isValid)
          }
          onInputChange={(value) => handleInputChange("login", value)}
        />
        {errors.login && <p className="error">{errors.login}</p>}

        <Input
          mode="email"
          label="Email Address"
          placeholder="Enter Your Email"
          goal="signup"
          onValidationChange={(isValid) =>
            handleValidationChange("email", isValid)
          }
          onInputChange={(value) => handleInputChange("email", value)}
        />
        {errors.email && <p className="error">{errors.email}</p>}

        <Input
          mode="password"
          label="Password"
          placeholder="Enter Your Password"
          goal="signup"
          onValidationChange={(isValid) =>
            handleValidationChange("password", isValid)
          }
          onInputChange={(value) => handleInputChange("password", value)}
        />
        {errors.password && <p className="error">{errors.password}</p>}

        <Input
          mode="text"
          label="School Name"
          placeholder="Enter Your School Name"
          goal="signup"
          onValidationChange={(isValid) =>
            handleValidationChange("schoolName", isValid)
          }
          onInputChange={(value) => handleInputChange("schoolName", value)}
        />
        {errors.schoolName && <p className="error">{errors.schoolName}</p>}

        <Input
          mode="text"
          label="Domain"
          placeholder="Enter Your Domain"
          goal="signup"
          onValidationChange={(isValid) =>
            handleValidationChange("domain", isValid)
          }
          onInputChange={(value) => handleInputChange("domain", value)}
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
