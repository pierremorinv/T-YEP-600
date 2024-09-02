import { useState, FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom"; // Import useNavigate
import { Input } from "../components/Input";
import "../sass/main.css";
import axios from "axios";
import { useAuth } from "~/context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate(); // Initialize useNavigate for redirection

  const [loginData, setLoginData] = useState({
    login: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    login: "",
    password: "",
  });

  const [generalError, setGeneralError] = useState<string | null>(null);

  const handleLogin = async (event: FormEvent) => {
    event.preventDefault();

    let newErrors = { login: "", password: "" };
    let isValid = true;

    // Basic validation
    if (!loginData.login) {
      newErrors.login = "Login is required.";
      isValid = false;
    }
    if (!loginData.password) {
      newErrors.password = "Password is required.";
      isValid = false;
    }

    setErrors(newErrors);

    const data = {
      login: loginData.login,
      password: loginData.password,
    };

    if (isValid) {
      try {
        const response = await axios.post(
          "http://localhost:3000/users/login",
          
          {
            login: data.login,
            password: data.password,
          },
          {
            headers: { "Content-Type": "application/json" },
            //withCredentials: true,
            
          },
          
        );

        if (response.status === 200) {
          console.log("Login successful!");
          login({ isConnected: true }); // Set the user as logged in

          // Redirect to the home page or the page the user was trying to access
          navigate("/homePage", { replace: true }); // Use navigate to redirect to the home page
        } else {
          setGeneralError("Login failed. Please try again.");
        }
      } catch (error) {
        console.error(error);
        if (axios.isAxiosError(error)) {
          if (error.response?.status === 401) {
            setGeneralError("Incorrect login or password. Please try again.");
          } else {
            setGeneralError("An unexpected error occurred. Please try again.");
          }
        } else {
          setGeneralError("An unexpected error occurred. Please try again.");
        }
      }
    }
  };

  const handleInputChange = (field: "login" | "password", value: string) => {
    setLoginData((prevState) => ({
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
          <h1 className="title-xl title-xl--white">
            Discover tailored events. Sign up for personalized recommendations today!
          </h1>
        </div>
      </div>

      <form onSubmit={handleLogin} className="form__form">
        <h1 className="title-l title-l--with-border title-l--white text-align-start">
          Login
        </h1>

        {generalError && <p className="error">{generalError}</p>}

        <Input
          mode="text"
          label="Email or Login"
          placeholder="Enter Your Email or Login"
          goal="login"
          onValidationChange={(isValid) => console.log(isValid)}
          onInputChange={(value) => handleInputChange("login", value)}
        />
        {errors.login && <p className="error">{errors.login}</p>}

        <Input
          mode="password"
          label="Password"
          placeholder="Enter Your Password"
          goal="login"
          onValidationChange={(isValid) => console.log(isValid)}
          onInputChange={(value) => handleInputChange("password", value)}
        />
        {errors.password && <p className="error">{errors.password}</p>}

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
